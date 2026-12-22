# Backend Direction: Dhaka City Auto-Identification & Demographic Rollup

> **Status:** Specification / Direction only (no DB schema or API implemented yet).

## 1. Purpose

In the admin dashboard **Customers Demographic** widget (below the Bangladesh map), **Dhaka City** appears right before **Dhaka Division**. This lets operations and marketing distinguish **Dhaka City** (metro urban core) from the broader **Dhaka District** and **Dhaka Division** — which also matches delivery pricing and logistics rules (e.g. *Inside Dhaka City* vs *Outside Dhaka City / Sub-urban*).

## 2. Administrative Distinction

| Level | Description | Governance | Subdivisions |
| :--- | :--- | :--- | :--- |
| **Dhaka City** | Continuous metropolitan urban core inside Dhaka District | **DNCC** (Dhaka North City Corporation) & **DSCC** (Dhaka South City Corporation) | Zones, Wards, and Metropolitan Thanas |
| **Dhaka District** | Regional district (~1,463.6 sq km) containing Dhaka City **plus** suburban/rural areas | Deputy Commissioner (DC) & local upazila/union councils | **5 Upazilas**: Savar, Keraniganj, Dhamrai, Nawabganj, Dohar — plus Dhaka City metro area |
| **Dhaka Division** | Largest regional block containing Dhaka District and neighboring districts | Divisional Administration | Dhaka, Gazipur, Narayanganj, Tangail, Narsingdi, Manikganj, Munshiganj, etc. |

## 3. Auto-Identification Rule (Backend Logic)

When a user selects a **district / upazila / thana / ward / postal code** during checkout or address entry, the backend **must automatically determine** whether the address is inside **Dhaka City** rather than relying on the user to toggle a checkbox manually.

### Deterministic Classification Steps
1. **Check `district`:**
   - If `district !== "Dhaka"` → `is_dhaka_city = false`, `city_corporation = null`.
2. **Check `upazila` / `thana` (for `district === "Dhaka"`):**
   - If the selected area is one of the **5 outside-city upazilas**:
     - `Savar`, `Keraniganj`, `Dhamrai`, `Nawabganj`, `Dohar`
     - → `is_dhaka_city = false`, `city_corporation = null` (treat as *Dhaka District — Outside Dhaka City / Suburban*).
   - If the selected area maps to a **DNCC** metropolitan thana/ward (e.g., Uttara, Mirpur, Gulshan, Banani, Badda, Pallabi, Mohammadpur, Tejgaon, Rampura, etc.):
     - → `is_dhaka_city = true`, `city_corporation = "DNCC"`.
   - If the selected area maps to a **DSCC** metropolitan thana/ward (e.g., Motijheel, Dhanmondi, Lalbagh, Old Dhaka / Kotwali, Sutrapur, Jatrabari, Khilgaon, Ramna, Shahbagh, etc.):
     - → `is_dhaka_city = true`, `city_corporation = "DSCC"`.
3. **Fallback (when only postal code or ward is provided):**
   - Match against a maintained `geo_locations` lookup table mapping `thana_id` / `ward_id` / `postal_code` → `{ is_dhaka_city, city_corporation }`.
4. **Snapshot on Order:**
   - Persist `is_dhaka_city` and `city_corporation` directly on the order/shipping address snapshot so future boundary updates (e.g., newly merged city corporation unions/wards) do not retroactively alter historical analytics.

## 4. Recommended Future Data Fields (Reference Only)

```text
geo_locations (lookup table)
- id
- division_name        // e.g. "Dhaka Division"
- district_name        // e.g. "Dhaka"
- upazila_or_thana     // e.g. "Dhanmondi" or "Savar"
- location_type        // "metro_thana" | "upazila"
- is_dhaka_city        // boolean (auto-resolved)
- city_corporation     // "DNCC" | "DSCC" | null
- postal_code          // optional fallback matcher

orders / shipping_addresses (snapshot fields)
- is_dhaka_city        // boolean
- city_corporation     // "DNCC" | "DSCC" | null
```

## 5. Recommended Dashboard Aggregation Contract

The demographic API should return `dhakaCity` as a dedicated metro rollup alongside `divisions[]` so the UI never double-counts Dhaka City orders inside `Dhaka Division` or `totalNationwideOrders`.

```json
{
  "dhakaCity": {
    "id": "city-dhaka",
    "name": "Dhaka City",
    "orderCount": 44,
    "percentage": 22,
    "zones": [
      { "id": "cc-dncc", "name": "Dhaka North (DNCC)", "orderCount": 25, "percentage": 12.5 },
      { "id": "cc-dscc", "name": "Dhaka South (DSCC)", "orderCount": 19, "percentage": 9.5 }
    ]
  },
  "divisions": [
    { "id": "div-dhaka", "name": "Dhaka Division", "orderCount": 96, "percentage": 48, "districts": [] }
  ]
}
```
