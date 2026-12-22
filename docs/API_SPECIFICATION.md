# Circuit Point BD - Admin Panel API Specification & Wire Contracts

**Document Version:** `1.10.0`  
**Last Updated:** `2026-12-22`  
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

---

## 9. Reminder & Note Hub Endpoints

Supports the left-sidebar **Reminder & Note** menu (`/reminders`) with four sub-menus: **Reminder** (`/reminders`), **Note** (`/reminders?tab=note`), **Customer Feedback** (`/reminders?tab=feedback`), and **Notification** (`/reminders?tab=notification`).

> **Implementation Status:** Currently backed by client-side mock state in `src/components/reminders/RemindersPageContent.tsx` (no DB/API calls wired yet). The contracts below serve as the backend implementation blueprint.

### 9.1. Reminders (`/api/admin/reminders/*`)
- `GET /api/admin/reminders`: Filterable list of reminders.
  - **Query Parameters:** `search` / `q`, `sortBy` (`newest` | `oldest` | `active`), `status` (`all` | `active` | `inactive`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "rem-1",
        "title": "Important Meeting",
        "description": "Arduino UNO R3 (DIP) Made in Italy - Board with USB Cable...",
        "createdTime": "10:23:11 PM",
        "createdDate": "05/06/2026",
        "scheduleDate": "Oct 24, 2026 · Mon",
        "scheduleTime": "10:23 PM",
        "isActive": true
      }
    ]
  }
  ```
- `POST /api/admin/reminders`: Create a new reminder entry.
- `PATCH /api/admin/reminders/:id`: Update reminder title, description, or scheduled date/time.
- `PATCH /api/admin/reminders/:id/status`: Toggle `isActive` boolean.
- `DELETE /api/admin/reminders/:id`: Remove one reminder (or support bulk delete via `DELETE /api/admin/reminders` with `{ "ids": string[] }`).
- `GET /api/admin/reminders/export`: Streams CSV (`ID,Title,Description,Created Date,Created Time,Schedule Date,Schedule Time,Status`).

### 9.2. Notes (`/api/admin/notes/*`)
- `GET /api/admin/notes`: Filterable list of structured admin notes.
  - **Query Parameters:** `search` / `q`, `sortBy` (`newest` | `oldest`), `type` (`all` | `Important` | `General` | `Reminder`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "note-1",
        "type": "Important",
        "createdLabel": "Oct 24, 2026 · 10:23 PM",
        "updatedLabel": "Oct 24, 2026 · 10:23 PM",
        "title": "Important Meeting customer issues",
        "lines": [
          "1/ Verify ESP32 and Arduino Uno R3 restock quantities with Dhaka warehouse."
        ]
      }
    ]
  }
  ```
- `POST /api/admin/notes`: Create a new note (`type`, `title`, `lines[]`).
- `PATCH /api/admin/notes/:id`: Update note `type`, `title`, or `lines[]`; backend refreshes `updatedLabel`.
- `DELETE /api/admin/notes/:id`: Delete a note record.
- `GET /api/admin/notes/export`: Streams CSV (`ID,Type,Created,Updated,Title,Content`).

### 9.3. Customer Feedback (`/api/admin/customer-feedback/*`)
- `GET /api/admin/customer-feedback`: Filterable inbox of customer feedback submissions with status tab counts.
  - **Query Parameters:** `search` / `q`, `status` (`all` | `unread` | `read` | `solved`), `sortBy` (`newest` | `oldest`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "counts": {
      "all": 4,
      "unread": 2,
      "read": 1,
      "solved": 1
    },
    "data": [
      {
        "id": "fb-101",
        "customerName": "Abdul Kuddus",
        "message": "A formal appreciation for the fast delivery inside Dhaka City (DNCC)...",
        "createdTime": "10:23:11 PM",
        "createdDate": "05/06/2026",
        "phone": "+880 1711-234567",
        "email": "abdul.kuddus@example.com",
        "status": "unread"
      }
    ]
  }
  ```
- `PATCH /api/admin/customer-feedback/:id/status`: Transition feedback state.
  - **Request Body:** `{ "status": "unread" | "read" | "solved" }`
  - **Response `200 OK`:** Returns updated feedback entry and refreshed `counts`.
- `DELETE /api/admin/customer-feedback/:id`: Delete a feedback entry.
- `GET /api/admin/customer-feedback/export`: Streams CSV (`ID,Customer Name,Created Date,Created Time,Phone,Email,Status,Message`).

### 9.4. Notifications (`/api/admin/notifications/*`)
- `GET /api/admin/notifications`: Returns admin system/alert notifications (`search` / `q`, `sortBy`, `readStatus`).
- `PATCH /api/admin/notifications/:id/read`: Marks a notification read/unread.
- `PATCH /api/admin/notifications/read-all`: Marks all notifications as read.
- `DELETE /api/admin/notifications/:id`: Deletes a notification.
- `GET /api/admin/notifications/export`: Streams CSV export of notifications.

---

## 10. Banner & News — Topbar Hot News (Marquee) Endpoints

Supports the **Topbar Hot News** submenu (`/banner-news/hot-news`) under the left-sidebar **Banner & News** group, managing announcements rendered by the storefront's `TopbarHotNews` (`animate-topbar-marquee`) component.

> **Implementation Status:** Currently backed by client-side mock state in `src/components/banner-news/HotNewsPageContent.tsx` matching `DEFAULT_HOT_NEWS` in `ckt-frontend/lib/admin-api.ts`.

### 10.1. Admin CRUD Endpoints (`/api/admin/hot-news/*`)
- `GET /api/admin/hot-news`: Lists all announcements ordered by `sortOrder`.
  - **Query Parameters:** `search` / `q`, `status` (`all` | `active` | `inactive`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "hot-24h-delivery",
        "text": "Full Bangladesh 24 Hour Delivery Available",
        "textBn": "সারা বাংলাদেশে ২৪ ঘণ্টায় দ্রুত ডেলিভারি সুবিধা",
        "href": "/delivery-info",
        "isActive": true,
        "sortOrder": 0,
        "updatedAt": "Dec 22, 2026"
      }
    ]
  }
  ```
- `POST /api/admin/hot-news`: Creates a new marquee announcement (`text` required; `textBn`, `href`, `isActive` optional). Validates `href` starts with `/`, `http://`, or `https://`.
- `PATCH /api/admin/hot-news/:id`: Updates announcement fields (`text`, `textBn`, `href`, `isActive`).
- `PATCH /api/admin/hot-news/:id/status`: Toggles `isActive`.
- `PATCH /api/admin/hot-news/reorder`: Batch updates `sortOrder` (`{ "items": [{ "id": string, "sortOrder": number }] }`).
- `DELETE /api/admin/hot-news/:id`: Deletes an announcement and compacts remaining `sortOrder` values.
- `GET /api/admin/hot-news/export`: Streams CSV (`ID,Sort Order,Text (EN),Text (BN),Link URL,Status,Updated At`).

### 10.2. Public Storefront Endpoint
- `GET /api/public/hot-news`: Returns only active (`isActive === true`) items ordered by `sortOrder` for `ckt-frontend/components/layout/topbar-hot-news.tsx`.

---

## 11. Admin & User Control Endpoints

Supports the **Admin / Moderator** submenu (`/admin-users`) under the left-sidebar **Admin & User** group.

> **Implementation Status:** Currently backed by client-side mock state in `src/components/admin-users/AdminUsersPageContent.tsx` (no DB/API calls wired yet). The contracts below serve as the backend implementation blueprint.

### 11.1. Admin & Moderator Accounts (`/api/admin/users/*`)
- `GET /api/admin/users`: Lists all admin/moderator accounts.
  - **Query Parameters:** `search` / `q`, `role` (`all` | `Super Admin` | `Admin` | `Moderator`), `status` (`all` | `Active` | `Inactive` | `Suspended`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "adm-001",
        "name": "Mainul Islam Tuhin",
        "email": "tuhin.admin@circuitpointbd.com",
        "phone": "01652145236",
        "location": "হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা",
        "status": "Active",
        "lastActive": "Oct 24, 2026 • 12:30 AM (23 Minute)",
        "role": "Super Admin"
      }
    ]
  }
  ```
- `POST /api/admin/users`: Creates a new admin or moderator account (`firstName`, `lastName`, `email`, `phone`, `altPhone?`, `address`, `role`, `status`, `frontView`, `requirePasswordReset`, `password`, `permissions`). Validates unique `email` and minimum 8-character `password`.
  - **`permissions` Matrix Shape:** Map keyed by module ID (`dashboard`, `orders`, `products`, `categories`, `stock`, `reminders`, `banner-news`, `statistics`, `transactions`, `admin-users`, `settings`), each containing `{ "view": boolean, "create": boolean, "edit": boolean, "delete": boolean }`.
- `PATCH /api/admin/users/:id`: Updates user profile fields (`firstName`, `lastName`, `email`, `phone`, `altPhone?`, `address`, `role`, `status`, `frontView`, `requirePasswordReset`, optional `password`, `permissions`).
- `PATCH /api/admin/users/:id/permissions`: Replaces or patches the user's module `permissions` matrix.
- `PATCH /api/admin/users/:id/status`: Updates account status (`{ "status": "Active" | "Inactive" | "Suspended" }`).
- `PATCH /api/admin/users/:id/role`: Updates assigned role (`{ "role": "Super Admin" | "Admin" | "Moderator" }`). Only `Super Admin` should be authorized to assign or revoke `Super Admin`.
- `POST /api/admin/users/:id/revoke-session`: Force-logs out the target user by invalidating their active session(s) / refresh tokens.
- `DELETE /api/admin/users/:id`: Removes or deactivates an account (must guard against deleting the last remaining `Super Admin`).

### 11.2. Security Settings (`/api/admin/security-settings`)
- `GET /api/admin/security-settings`: Returns current admin panel security policies.
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": {
      "require2FA": true,
      "sessionTimeoutMinutes": 60,
      "maxLoginAttempts": 5
    }
  }
  ```
- `PATCH /api/admin/security-settings`: Updates security policies (`require2FA`: boolean, `sessionTimeoutMinutes`: integer >= 5, `maxLoginAttempts`: integer 3–10). Restricted to `Super Admin`.

### 11.3. Roles & RBAC Permissions (`/api/admin/roles/*`, `/api/admin/permissions`)
Supports the **Permission** submenu (`/admin-users/permissions`) under **Admin & User**.
- `GET /api/admin/roles`: Lists all role templates (`id`, `name`, `description`, `isLocked`, `userCount`, `permissions`).
- `POST /api/admin/roles`: Creates a custom role template (`name`, `description`, optional initial `permissions` matrix).
- `PATCH /api/admin/roles/:id/permissions`: Replaces the role's permission matrix across all module IDs (`view`, `create`, `edit`, `delete`, `export`). Must reject edits targeting a locked `Super Admin` role (`403 Forbidden`).
- `GET /api/admin/users/:id/permissions`: Returns effective permissions for a staff member, indicating whether a custom per-user override is active (`isOverride`: boolean, `inheritedRoleId`: string, `permissions`: matrix).
- `PATCH /api/admin/users/:id/permissions`: Sets or updates a custom per-user permission override (`view`, `create`, `edit`, `delete`, `export` per module).
- `DELETE /api/admin/users/:id/permissions`: Clears a user's custom override so they revert to their assigned role's template.

### 11.4. Customer Directory Endpoints (`/api/admin/customers/*`)
Supports the **Customers** submenu (`/admin-users/customers`) under **Admin & User**.
- `GET /api/admin/customers`: Returns a paginated list of customer directory records.
  - **Query Parameters:** `search` / `q` (matches name, email, phone, `C-ID`, address, remark), `status` (`all` | `Unassigned` | `Important` | `Fraud` | `Banned`), `segment` (`all` | `Lead` | `Follow Up` | `Wholesale` | `Problem`), `sort` (`newest` | `oldest` | `ltv-desc` | `coins-desc` | `orders-desc`), `page` (default `1`), `pageSize` (default `10`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "cust-001",
        "cid": "#2105",
        "name": "MD Rafiqul Islam",
        "email": "rafiqul.islam@gmail.com",
        "phone": "01712345678",
        "location": "হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা",
        "totalOrders": 5,
        "deliveredOrders": 4,
        "cancelledOrders": 1,
        "lifetimeValue": 18450,
        "coinBalance": 620,
        "coinValueBdt": 310,
        "status": "Important",
        "segments": ["Wholesale", "Follow Up"],
        "remarkNote": "Regular robotics club buyer. Prefers evening delivery.",
        "joinedAt": "2026-08-12",
        "lastOrderAt": "Oct 24, 2026"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "totalRecords": 1,
      "totalPages": 1
    }
  }
  ```
- `GET /api/admin/customers/:id`: Returns full profile details, lifetime value breakdown, coin value, repeat order summary, status, segments, and remark history for a single customer.
- `PATCH /api/admin/customers/:id/remark`: Updates customer classification and internal note (`{ "status": "Unassigned" | "Important" | "Fraud" | "Banned", "segments": ("Lead" | "Follow Up" | "Wholesale" | "Problem")[], "remarkNote": string }`).
- `GET /api/admin/customers/export`: Streams RFC 4180 CSV (`C-ID,Name,Email,Phone,Location,Total Orders,Delivered Orders,Cancelled Orders,Lifetime Value (BDT),Coin Balance,Coin Value (BDT),Status,Segments,Remark`) honoring active filters or selected customer IDs.

---

## 12. Blog Moderation & Product Highlight Endpoints

Supports the **Blog** menu (`/blog-panel`) in the left sidebar. Users submit blog drafts from the storefront (client side); admins review, edit, approve/publish or reject submissions, and attach ordered **mentioned/highlighted products** so the storefront blog details page can showcase related store items.

> **Implementation Status:** Currently backed by client-side mock state in `src/components/blog/BlogPanelContent.tsx` (no DB/API calls wired yet). The contracts below serve as the backend implementation blueprint.

### 12.1. Client Storefront Submission & Public Endpoints
- `POST /api/public/blogs`: Authenticated customer/author submits a new blog post (`title`, `category`, `excerpt`, `content`, `coverImageUrl`). Server MUST force initial `status: "Pending Review"` and empty `mentionedProductIds: []`.
- `GET /api/public/blogs`: Lists only `Published` blog posts for the storefront listing page.
- `GET /api/public/blogs/:slug`: Returns a `Published` blog post together with resolved, ordered **`highlightedProducts`** (`id`, `sku`, `name`, `slug`, `price`, `stock`, `thumbnailUrl`) so the blog details page displays featured products directly beneath/alongside the article.

### 12.2. Admin Moderation & Highlighted Products (`/api/admin/blogs/*`)
- `GET /api/admin/blogs`: Lists all blog submissions with pagination and filters.
  - **Query Parameters:** `search` / `q` (matches `id`, `title`, `authorName`, `authorEmail`, `category`), `status` (`all` | `Pending Review` | `Published` | `Needs Revision` | `Rejected`), `category`, `page` (default `1`), `pageSize` (default `10`).
  - **Response `200 OK`:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "BLG-108",
        "title": "ESP32 WiFi Mesh Networking: Complete Hardware Setup Guide",
        "slug": "esp32-wifi-mesh-networking-guide",
        "authorName": "Engr. Nayeem Islam",
        "authorEmail": "nayeem.iot@gmail.com",
        "category": "IoT & Wireless",
        "excerpt": "Step-by-step guide to creating a self-healing ESP32 mesh network...",
        "content": "Full article body...",
        "coverImageUrl": "/images/brand-logo.svg",
        "views": 18420,
        "submittedAt": "2026-12-22T10:15:00Z",
        "updatedAt": "2026-12-22T10:15:00Z",
        "status": "Pending Review",
        "adminNote": "",
        "mentionedProductIds": ["prd-101", "prd-109"]
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "totalRecords": 1,
      "totalPages": 1
    }
  }
  ```
- `GET /api/admin/blogs/:id`: Fetches a single submission with full content and current ordered `mentionedProductIds`.
- `PATCH /api/admin/blogs/:id`: Updates editable fields (`title`, `slug`, `category`, `excerpt`, `content`, `coverImageUrl`, `status`, `adminNote`, `mentionedProductIds` ordered array).
- `PATCH /api/admin/blogs/:id/status`: Quick moderation transition (`{ "status": "Pending Review" | "Published" | "Needs Revision" | "Rejected", "adminNote"?: string }`).
- `PUT /api/admin/blogs/:id/products`: Replaces the ordered array of highlighted products attached to a blog (`{ "mentionedProductIds": string[] }`). Order determines display sequence on the storefront blog details page.
- `DELETE /api/admin/blogs/:id`: Removes a blog submission.
- `GET /api/admin/blogs/export`: Streams RFC 4180 CSV (`ID,Title,Author,Author Email,Category,Status,Views,Highlighted Product SKUs,Submitted At,Updated At`).

---

## 13. API Integrations (Courier API & Bulk SMS / OTP)

Supports the **API Integration** menu in the left sidebar (`/api-integration/courier` and `/api/admin/integrations/*`).

> **Security & Implementation Status:** Currently backed by client-side mock state in `src/components/api-integration/*` (no live external calls or DB storage wired yet). When implemented on the backend, **all secret keys/tokens MUST be encrypted at rest and returned masked** in `GET` responses; blank/unchanged masked secret values on `PUT` must preserve the existing secret.

### 13.1. Courier API Endpoints (`/api/admin/integrations/courier/*`)
- `GET /api/admin/integrations/courier`: Returns configured Bangladesh courier providers (`steadfast`, `pathao`, `redx`, `paperfly`) with masked credentials, environment (`sandbox` | `production`), webhook callback URLs, connection status, and default dispatch policy.
- `PUT /api/admin/integrations/courier/:provider`: Updates a provider's credentials (`baseUrl`, `apiKey`, `secretKey`, `clientId`, `clientSecret`, `storeId`, `accessToken`, `username`, `password`), `environment`, and `enabled` flag.
- `POST /api/admin/integrations/courier/:provider/test`: Performs a server-side health/auth check against the selected courier API and returns `{ "success": boolean, "status": "Connected" | "Disconnected", "latencyMs": number, "message": string }`.
- `PATCH /api/admin/integrations/courier/settings`: Updates default dispatch policy (`defaultCourierId`, `autoBookOnApprove`: boolean, `syncIntervalMin`: integer `>= 5`).
- `POST /webhooks/courier/:provider`: Public inbound webhook receiver (signature/token verified per provider) that automatically maps courier status events (`picked_up`, `in_transit`, `delivered`, `cancelled`, `returned`) back to order fulfillment states.

### 13.2. Bulk SMS & OTP Endpoints (`/api/admin/integrations/sms/*`)
- `GET /api/admin/integrations/sms`: Returns SMS gateways (`bulksmsbd`, `greenweb`, `sslwireless`, `alphasms`) with masked API keys, active `primaryGatewayId`, estimated balance, OTP security policy, and automated templates.
- `PUT /api/admin/integrations/sms/:provider`: Updates gateway configuration (`apiUrl`, `apiKey`, `senderId`, `enabled`, `isPrimary`).
- `POST /api/admin/integrations/sms/:provider/test`: Checks gateway reachability / balance via server-side call.
- `PATCH /api/admin/integrations/sms/otp-policy`: Updates OTP security rules (`otpLength`: `4` | `6`, `otpExpirySec`: `60–900`, `maxAttempts`: `3–10`, `resendCooldownSec`: `30–300`).
- `PUT /api/admin/integrations/sms/templates`: Updates automated transactional templates (`auth.otp`, `order.created`, `order.shipped`, `order.delivered`) supporting variables `{otp}`, `{name}`, `{order_id}`, `{amount}`, `{courier}`, `{tracking_url}`.
- `POST /api/admin/integrations/sms/send-test`: Dispatches a test SMS (`{ "phone": "01XXXXXXXXX", "templateId": string }`) through the primary gateway (strictly restricted to authorized admins and rate-limited).

---

## 14. AI Management & Cache Control Endpoints

Supports the **AI Management** (`/ai-management`) and **Clear Cache** (`/clear-cache`) menus in the left sidebar.

> **Implementation Status:** Currently backed by client-side mock state in `src/components/ai-management/*` and `src/components/clear-cache/*`. API keys MUST be encrypted at rest and returned masked on the backend.

### 14.1. AI Management (`/api/admin/ai/*`)
- `GET /api/admin/ai/settings`: Returns active provider (`gemini` | `openai` | `anthropic`), default `model`, masked `apiKey`, `temperature`, `maxTokens`, `monthlyBudgetUsd`, estimated spend, and feature toggle flags with daily call counts.
- `PUT /api/admin/ai/settings`: Updates provider configuration, budget cap, and feature toggles (`product-desc`, `en-bn-translate`, `blog-highlight-suggest`, `support-reply`, `search-synonyms`).
- `POST /api/admin/ai/test`: Runs an authenticated admin test prompt against the configured provider and returns generated text + token usage metrics.

### 14.2. Cache Management (`/api/admin/cache/*`)
- `GET /api/admin/cache/status`: Returns size (MB), item count, and `lastClearedAt` for each cache bucket (`catalog`, `banner`, `search`, `blog`, `media`, `route`) plus recent purge logs.
- `POST /api/admin/cache/clear`: Purges a specific cache scope or all layers (`{ "scope": "all" | "catalog" | "banner" | "search" | "blog" | "media" | "route" }`) and records an audit log entry.

---

## 15. Landing Page Campaign Endpoints

Supports the **Landing Page** menu (`/landing-page`) in the left sidebar (directly below **Project Builder**).

> **Implementation Status:** Currently backed by client-side mock state in `src/components/landing-page/LandingPagesContent.tsx` (no DB/API calls wired yet).

- `GET /api/admin/landing-pages`: Lists campaign landing pages with optional `search` / `q` and `status` (`all` | `Published` | `Draft`) filters.
- `POST /api/admin/landing-pages`: Creates a landing page (`title`, `slug`, `linkedProduct`, `status`). Validates unique `slug`.
- `PATCH /api/admin/landing-pages/:id`: Updates title, slug, linked product/combo, or status (`Published` | `Draft`).
- `DELETE /api/admin/landing-pages/:id`: Removes a landing page.

---

## 16. Manual Admin Order Creation (Top Header `Add New` → `Create Order`)

Supports creating manual orders from **Messenger**, **WhatsApp**, **Walk-in Shop**, **Phone Call**, **Facebook**, or **Other** channels directly from the global header **`Add New`** menu.

> **Implementation Status:** Currently backed by client-side mock state in `src/components/orders/CreateOrderModal.tsx` (no DB/API calls wired yet).

- `POST /api/admin/orders/manual`: Creates a manual admin-initiated order.
  - **Request Body:**
  ```json
  {
    "source": "Messenger",
    "customerId": "cust-001",
    "customer": {
      "name": "MD Rafiqul Islam",
      "phone": "01712345678",
      "district": "Dhaka City",
      "thana": "Mirpur",
      "address": "Section 10, Block C, Mirpur, Dhaka"
    },
    "items": [
      {
        "productId": "prd-101",
        "sku": "ESP32-DEV-V1",
        "quantity": 2,
        "unitPrice": 520
      }
    ],
    "pricing": {
      "subtotal": 1040,
      "deliveryCharge": 60,
      "discount": 0,
      "grandTotal": 1100
    },
    "payment": {
      "status": "partial",
      "method": "bKash",
      "paidAmount": 200,
      "codValue": 900
    },
    "note": "Messenger order confirmation"
  }
  ```
  - **Validation Rules:**
    - `items` is **mandatory** and must contain at least 1 product with `quantity >= 1`.
    - `customerId` is **optional** (null for guest / walk-in / unlinked social buyers).
    - `customer.name` and `customer.phone` are **required**.
    - `customer.address` is required for non-`Walk-in Shop` orders.
    - Server MUST recompute `subtotal`, `grandTotal`, and `codValue = max(0, grandTotal - paidAmount)` and auto-tag Dhaka City orders based on `district`/`thana`.
  - **Response `201 Created`:** `{ "success": true, "data": { "orderId": "#ORD-2026-841", "codValue": 900, "status": "Pending" } }`.




