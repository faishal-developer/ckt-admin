# Circuit Point BD - Admin Panel API Specification & Wire Contracts

**Document Version:** `1.9.0`  
**Last Updated:** `2026-11-27`  
**Status:** `Active / Approved`  
**Target Architecture:** Next.js 16 App Router REST Handlers (`admin/src/app/api/admin/*`)

---

## 1. Overview & Architectural Principles

This document defines the REST JSON wire contracts and integration endpoints implemented across the Circuit Point BD Admin Panel.

### Core Standards:
1. **JSON Over HTTP**: All requests and responses use `application/json` (except streaming CSV exports which use `text/csv`).
2. **Sub-400 Line Rule**: Handlers and service modules are strictly structured under 400 lines per file.
3. **Rule 4 Compliance**: No physical database engines, migrations, or ORM schemas are prescribed. Contracts represent frontend-backend wire structures and transactional in-memory services.
4. **Standard Envelope**:
```typescript
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
```

---

## 2. Category Management & Tree Navigation Endpoints

### 2.1. Hierarchical Tree Endpoint
- **Route:** `GET /api/admin/categories/tree`
- **Description:** Returns the complete 3-tier category hierarchy with rolled-up and direct product counts.
- **Response `200 OK`:**
```json
{
  "success": true,
  "count": 18,
  "tree": [
    {
      "id": "cat-001",
      "code": "#CAT-001",
      "name": "Robotics & Kits",
      "slug": "robotics-and-kits",
      "level": 0,
      "parentId": null,
      "path": "cat-001",
      "sortOrder": 0,
      "productCount": 142,
      "directProductCount": 35,
      "totalProductCount": 142,
      "logoUrl": "/images/cat-robotics.png",
      "bannerUrl": null,
      "coverImageUrl": null,
      "status": "active",
      "isActive": true,
      "frontView": "visible",
      "isFeatured": true,
      "children": [
        {
          "id": "sub-001",
          "code": "#CAT-004",
          "name": "Microcontrollers",
          "slug": "microcontrollers",
          "level": 1,
          "parentId": "cat-001",
          "path": "cat-001/sub-001",
          "sortOrder": 0,
          "productCount": 68,
          "directProductCount": 24,
          "totalProductCount": 68,
          "isActive": true,
          "status": "active",
          "frontView": "visible",
          "children": []
        }
      ]
    }
  ]
}
```

### 2.2. Category List (Flat & Filtered)
- **Route:** `GET /api/admin/categories`
- **Query Parameters:**
  - `search` / `q`: Case-insensitive name, code, or slug filter.
  - `status`: `all` | `active` | `inactive`
  - `level`: `0` | `1` | `2`
  - `parentId`: Filter direct children of a given parent category ID.
  - `frontView`: `visible` | `hidden`

### 2.3. Sibling Drag-and-Drop Batch Reorder
- **Route:** `PATCH /api/admin/categories/reorder`
- **Description:** Batch updates sort orders and parent relationships from tree drag and drop.
- **Request Body:**
```json
{
  "items": [
    { "id": "cat-001", "sortOrder": 0, "parentId": null },
    { "id": "cat-002", "sortOrder": 1, "parentId": null },
    { "id": "sub-001", "sortOrder": 0, "parentId": "cat-001" }
  ]
}
```
- **Response `200 OK`:**
```json
{
  "success": true,
  "count": 3,
  "message": "Reordered 3 categories successfully."
}
```

### 2.4. Next Category ID
- **Route:** `GET /api/admin/categories/next-id`
- **Response `200 OK`:**
```json
{
  "success": true,
  "nextCategoryCode": "#CAT-019",
  "nextId": "cat-019"
}
```

### 2.5. Category Detail with Ancestor Breadcrumbs
- **Route:** `GET /api/admin/categories/:id`
- **Response `200 OK`:**
```json
{
  "success": true,
  "category": {
    "id": "sub-sub-001",
    "code": "#CAT-011",
    "name": "ESP32 Boards",
    "slug": "esp32-boards",
    "level": 2,
    "parentId": "sub-001",
    "path": "cat-001/sub-001/sub-sub-001",
    "sortOrder": 0,
    "isActive": true,
    "status": "active",
    "frontView": "visible",
    "ancestors": [
      { "id": "cat-001", "code": "#CAT-001", "name": "Robotics & Kits", "level": 0 },
      { "id": "sub-001", "code": "#CAT-004", "name": "Microcontrollers", "level": 1 }
    ]
  }
}
```

### 2.6. Category Update with Cycle Prevention
- **Route:** `PATCH /api/admin/categories/:id`
- **Cycle Prevention:** Rejects any `parentId` equal to `id` or any of its descendant IDs with `400 Bad Request`.
- **Materialized Path Updates:** Automatically updates paths of all child/grandchild categories.

### 2.7. Safe Category Deletion with Reassignment
- **Route:** `DELETE /api/admin/categories/:id`
- **Query Parameter / Body:** `reassignToCategoryId` (optional string)
- **Dependency Check:** If category has children or products and `reassignToCategoryId` is missing:
  - **Response `409 Conflict`:**
  ```json
  {
    "success": false,
    "error": "Category has 2 child categories and 14 products. Please designate a reassignment target category.",
    "affectedChildrenCount": 2,
    "affectedProductsCount": 14,
    "requiresReassignment": true
  }
  ```
- **Successful Deletion `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Category cat-001 deleted. 2 subcategories and 14 products reassigned to cat-002.",
    "deletedId": "cat-001",
    "reassignedToId": "cat-002",
    "affectedChildrenCount": 2,
    "affectedProductsCount": 14
  }
  ```

---

## 3. Brand Management Endpoints (`/api/admin/brands/*`)

### 3.1. Brand List
- **Route:** `GET /api/admin/brands`
- **Query Parameters:** `page`, `limit`, `search`, `status` (`all` | `active` | `inactive`), `categoryId`, `sortBy` (`newest` | `oldest` | `name-asc` | `name-desc` | `products-high` | `products-low`), `frontView`
- **Response `200 OK`:** `{ success: true, brands: BrandItem[], meta: BrandPaginationMeta }`

### 3.2. Brand Mutation Endpoints
- `GET /api/admin/brands/next-id`: Returns `{ success: true, nextBrandCode: "#BRD-xxx", nextId: "brd-xxx" }`.
- `POST /api/admin/brands`: Creates brand with validated unique slug and image assets.
- `GET /api/admin/brands/:id`: Brand detail by ID.
- `PATCH /api/admin/brands/:id`: Update brand fields.
- `DELETE /api/admin/brands/:id`: Delete brand record.
- `PATCH /api/admin/brands/:id/status`: Toggle `isActive` or `frontView`.
- `GET /api/admin/brands/export`: Streams RFC 4180 CSV spreadsheet.

---

## 4. Flash Sale Campaigns & Stacked Pricing Endpoints (`/api/admin/flash-sales/*`)

### 4.1. Campaign List & Mutation
- `GET /api/admin/flash-sales`: List all flash sales with search and status filters.
- `POST /api/admin/flash-sales`: Create flash campaign with strictly `flashPrice < currentPrice` validation for product targets.
- `GET /api/admin/flash-sales/:id`: Single flash sale campaign with items list.
- `PATCH /api/admin/flash-sales/:id`: Update campaign schedule or items.
- `DELETE /api/admin/flash-sales/:id`: Remove flash sale campaign.

### 4.2. Dual / Stacked Pricing Resolution Engine
- **Route:** `POST /api/admin/flash-sales/resolve-pricing`
- **Request Body:** `{ productId: string, originalPrice: number, currentPrice: number, categoryId?: string }`
- **Pricing Math:**
  - `regularDiscountAmount = originalPrice - currentPrice`
  - `flashDiscountAmount = currentPrice - flashPrice`
  - `finalPrice = flashPrice`
  - `totalSavings = originalPrice - finalPrice`
  - `totalDiscountPercent = Math.round((totalSavings / originalPrice) * 100)`
- **Response `200 OK`:** Returns structured `StackedProductPricing` object.

---

## 5. Coupon Promotion Endpoints (`/api/admin/coupons/*`)

- `GET /api/admin/coupons`: Paginated coupon vouchers with search.
- `POST /api/admin/coupons`: Ingest coupon with code uniqueness check, min/max spend, per-customer limits, and inclusion/exclusion rules.
- `GET /api/admin/coupons/:id`: Coupon detail by ID.
- `PATCH /api/admin/coupons/:id`: Partial rule or status update.
- `DELETE /api/admin/coupons/:id`: Delete coupon voucher.
- `POST /api/admin/coupons/validate`: Evaluates cart items against inclusion/exclusion rules, minimum spend, and per-user limits, returning itemized eligibility and discount totals.

---

## 6. Combo / Bundle Package Endpoints (`/api/admin/combos/*`)

- `GET /api/admin/combos`: Filterable list of combo packages with engagement metrics and bundle pricing.
- `POST /api/admin/combos`: Creates combo package; valuations strictly use `regularPrice`, discarding standalone product discounts.
- `GET /api/admin/combos/:id`: Detail with snapshot item records and available stock computation (`min(floor(stock / quantity))`).
- `PATCH /api/admin/combos/:id`: Update combo items or discount scheme.
- `DELETE /api/admin/combos/:id`: Delete combo bundle.
- `GET /api/admin/products/search`: Search products for bundle selection by name, SKU, or category.

---

## 7. Product Catalog & Add/Edit Endpoints (`/api/admin/products/*`)

- `GET /api/admin/products`: Full catalog query with status tabs, search, category filter, and sorting.
- `POST /api/admin/products`: Complete product creation supporting multi-tiered quantity pricing, variants, warranty, and optional brand assignment (`brandId?: string | null`).
- `PATCH /api/admin/products/:id`: Full or partial product update.
- `PATCH /api/admin/products/:id/status`: Toggle product `active` / `inactive`.
- `PATCH /api/admin/products/:id/price`: Inline quick price edit with margin calculation.
- `GET /api/admin/products/export-csv`: CSV catalog stream.

---

## 8. Transactions & Order Management Endpoints

- `GET /api/admin/transactions`: Multi-channel mobile banking payment logs.
- `PATCH /api/admin/transactions/:id/verify`: 3-state manual payment verification (`Unverified`, `Verified`, `False`).
- `PATCH /api/admin/transactions/:id/audit`: Manual audit note, receiving account, and TrxID editing with duplicate warning.
- `GET /api/admin/orders`: Filterable orders feed by status, payment type, and keyword.
- `GET /api/admin/orders/:id/detail`: Single order detail with items, partial payment transactions, and timeline.

