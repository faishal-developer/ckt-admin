# Circuit Point BD - Admin Panel Business Requirements

**Document Version:** `1.9.0`  
**Last Updated:** `2026-11-27`  
**Status:** `Active / Approved`  
**Implementation Target:** `e:\ckt\admin` (Next.js 16 App Router, React 19, Tailwind CSS v4)  

---

## 1. Executive Summary & Vision

The **Circuit Point BD Admin Panel** provides a unified command center for managing Bangladesh's premier robotics and electronics e-commerce enterprise. It integrates omnichannel customer engagement, warehouse inventory controls, real-time analytics, physical retail Point of Sale (POS), and multi-gateway financial ledger auditing into a single performant dashboard.

---

## 2. User Roles & Security Matrix

| Role | Permissions & Scope | Accessible Top-Bar Modules |
| :--- | :--- | :--- |
| **Super Admin** | Full root permissions across all operations, financials, settings, and staff credentials. | All Tabs, Omnichannel, POS, Ledgers, Settings |
| **Shop / Inventory Manager** | Catalog editing, stock tracking, order fulfillment, and supplier purchase orders. | Dashboard, Products, Orders, Statistics, Quick Add |
| **Cashier / Retail Clerk** | Counter sales processing, walk-in customer receipts, barcode lookup, drawer close. | POS, Basic Search |
| **Support Agent** | Real-time social messaging, tickets, dispute resolution, and review moderation. | Omnichannel Drawer, Blog Panel, Customer Action |
| **Content Editor** | Article drafting, technical tutorial authoring, and review queues. | Blog Panel, Quick Add Blog |

---

## 3. Top Navigation Bar Functional Requirements

### 3.1. Tier 1: Primary Navigation & Utility Command Bar (`height: 75px`, `bg-[#0C3B79]`)
- **BR-ADM-001 (Home & Shortcuts):**
  - Circular `Home` button navigates directly to `/` from any sub-view.
  - `Pages / Quick-Notes` button opens a floating modal allowing administrators to save scratchpad notes and pin high-frequency deep links.
- **BR-ADM-002 (Primary Module Tabs):**
  - **`Dashboard` Tab:** Default active state on root `/` and `/statistics/*`. Displays white background with `#1877F2` accents when active.
  - **`Blog Panel` Tab:** Features red badge indicator showing `13` unread submissions. Navigates to `/blog-panel`.
  - **`+ Add New` Action Pill:** Rounded-full pill opening a dropdown menu with 4 quick creation actions: `Add Product`, `Create Order`, `New Blog Post`, `Add Coupon`.
  - **`POS` Tab:** Navigates directly to the Point of Sale terminal (`/pos`).
  - **`Transactions` Tab:** Navigates to `/transactions` for multi-channel financial ledger reconciliation.
- **BR-ADM-003 (System Alerts & Tray):**
  - `Reminders` button displays a badge count of `3` pending scheduled reminders and opens a dropdown list.
  - `Notifications` button displays a badge count of `17` unread system alerts and opens a list of recent activities.
  - `Collapse Tray` toggle button collapses or restores the lower top-bar tiers (Tier 2 & Tier 3), reducing header height from `195px` to `75px` for maximum workspace canvas visibility.

### 3.2. Tier 2: Reminders & Omnichannel Communication Bar (`height: 60px`)
- **BR-ADM-004 (Actionable Reminder Notice):**
  - Prominent horizontal pill displaying active alerts (e.g., `"Daily Inventory Sync scheduled at 06:00 PM"`).
- **BR-ADM-005 (Omnichannel Messaging Ecosystem):**
  - Provides instant one-click access to 13 communication channels:
    1. `Live Chat` (Badge: **17**)
    2. `Gmail`
    3. `Facebook` (Badge: **7**)
    4. `Customers Group`
    5. `Instagram`
    6. `Messenger` (Badge: **8**)
    7. `WhatsApp` (Badge: **6**)
    8. `Imo`
    9. `Telegram`
    10. `YouTube`
    11. `X (Twitter)`
    12. `TikTok`
    13. `LinkedIn`
  - Clicking any active badge immediately opens the customer conversation drawer without page reloads.

### 3.3. Tier 3: Search & Analytics Date Filter Bar (`height: 60px`)
- **BR-ADM-006 (Global Real-Time Search):**
  - 300px pill search input in `#0C3B79` bar with responsive expansion.
  - Live filtering across products, customer orders, and telemetry records.
- **BR-ADM-007 (Date Preset Filtering):**
  - 5 interactive pills: `Today`, `Yesterday`, `Last week`, `Last month`, and `Custom Date`.
  - `Custom Date` opens an interactive popover with `From Date` and `To Date` native calendar pickers.
  - Applying date filters synchronizes active analytics without disrupting page routing.

---

## 4. Sub-Panel Functional Specifications

### 4.1. Editorial Desk (`/blog-panel`)
- **BR-ADM-008:** Displays submissions queue showing the 13 pending articles.
- **BR-ADM-009:** Allows one-click preview, approval, rejection, and live publication.
- **BR-ADM-010:** Displays performance metrics: Total Articles, Published, In Review, and Views.

### 4.2. Point of Sale Terminal (`/pos`)
- **BR-ADM-011:** High-speed barcode scanner compatibility (`Enter` key auto-adds SKU to active cart).
- **BR-ADM-012:** Live tax/VAT computation (5% standard electronics rate) and discount application.
- **BR-ADM-013:** Multi-method payment capture (Cash, bKash, Nagad, Visa/Mastercard) with instant receipt printing.

### 4.3. Financial Transactions Ledger (`/transactions`)
- **BR-ADM-014:** Consolidated auditing across bKash Merchant, Nagad, Cards, and Cash on Delivery.
- **BR-ADM-015:** Real-time net revenue calculation deducting payment gateway service charges (e.g., 1.5% bKash fee).

### 4.4. Primary Dashboard Command Center (`/` & `PrimaryDashboard.tsx`)
- **BR-ADM-016 (Date Header & Quick Alerts):** 70px white header card (`rounded-[5px]`) displaying `1 Jun, 2026`, `10:30 AM Mon Day`, and 4 interactive summary task cards (`Today Task` [7], `Low Stock` [11], `Out of Stock` [6], `Pick List` [11/26]).
- **BR-ADM-017 (Quad KPI Summary Strips):** 130px strips: `Order` (`bg-[#1877F2]`, solid pill badges `105`); `Shipment`, `Insight`, and `Blog` (`bg-white`, outlined pill badges `105`). Each strip embeds an interactive 5-point hourly sparkline (`12AM`–`12PM`), semantic trend percentages, and Bangladeshi Taka (`1547 Tk`) volume readouts.
- **BR-ADM-018 (Quick Action Navigation Dock):** 100px dock (`bg-[#1877F2]/20`) hosting 8 circular `80×80px` white action buttons with hover animations: `All Product`, `Landing Page`, `Track Order`, `Q&A`, `Review`, `Map`, `Graph`, `User Profile`.
- **BR-ADM-019 (Entity & Metric Analytics Matrix):** Segmented entity switcher (`Product` [default], `Combo`, `Category`), 300px live search input (`Search By ID or Name`), and 6 metric column filter pills (`Order`, `Add to Cart`, `Wishlist`, `Visitor`, `Full View`, `Like/Love`) dynamically highlighting active table columns in `bg-[#1877F2]/20`.
- **BR-ADM-020 (Data Table & Pagination Footer):** 70px rows featuring dual checkboxes (primary row selection updating `X Selected` and secondary status toggle), product thumbnails, SKU subtitles, and stacked percentage + integer metrics; accompanied by a 60px `#E2EDF4` pagination footer with page size dropdown, circular numeric buttons, and document export inspection CTA.

### 4.5. Search Analytics & Insights Dashboard (`/dashboard/search-analytics`)
- **BR-ADM-021 (Hero KPI Banner):** 270px gradient card (`linear-gradient(135deg, #1877F2 0%, #822DFF 100%)`) hosting 8 white metric sub-cards with semantic trend indicators: `Total Keyword` (2,450), `Total Hit` (3,650), `Match Search` (2,150), `Not Match Search` (750), `User` (1,245), `Unique User` (1,245), `Result Count` (24,150), and `Conversion Rate` (6.50%).
- **BR-ADM-022 (Search, Sort & View Switcher):** 155px white card with `300px`–`700px` keyword search input, `250px` sort dropdown (`Most Hits`, `Newest`, `Highest Conversion`, `Zero Results`), and 6 pill tabs: `Time Graph` (default active), `All Keyword`, `Summary`, `User Summary`, `Top Match`, and `Top Not Match`.
- **BR-ADM-023 (Dark Spline Area Graph):** 600px `#14141C` dark card with 3 cubic-bezier spline curves (`strokeWidth={2}`): `Total Search` (`#8979FF`), `Unique User` (`#FF928A`), and `Total Keywords` (`#3CC3DF`) featuring neon drop-shadow glow filters, vertical linear gradient area fills (30% to 5%), series legend toggles, 4-way time granularity (`Daily`, `Weekly`, `Monthly`, `Yearly`), and hover glass tooltips.
- **BR-ADM-024 (Intent Intelligence Sub-Views):** Tabular sub-views rendering keyword hit counts, result availability, conversion rates, zero-result demand alerts, and user search sessions.

### 4.6. All Keyword Intelligence Table & Merchandising Workflow (`/dashboard/search-analytics`)
- **BR-ADM-025 (8-Column Data Table Matrix):** Centered `1080px` table layout on `/dashboard/search-analytics` with `min-w-[980px]` horizontal overflow wrapper:
  - 8-column grid: `grid-cols-[44px_56px_130px_130px_1fr_140px_130px_110px]`.
  - Checkbox (master selection with indeterminate partial logic, individual row checkboxes updating `X Select` count).
  - SN: Centered serial number badge (`#F1F4F7`, text `#4D4D4D`).
  - Date Time: Stacked timestamp format (`time` line 1, `date` line 2 in `#808080`).
  - User ID: Customer name or session code (`Rahim Uddin`, `8F4A92KD`, `7G4FEE95`).
  - Keyword: Clickable blue link (`text-[#1877F2] font-semibold hover:underline`) triggering merchandising modal.
  - Result: Number of matching products returned (e.g. 27, 13, 0).
  - Status: Semantic status badge (`Match` in `#E8FFEA`/`#25D366` vs `Not Match` in `#FFEAE8`/`#FF3300`).
  - Popup Message: Quick action button launching merchandising analysis modal.
- **BR-ADM-026 (Summary Metrics Footer Card):** 90px `#F9FAFB` footer card with 6 metric columns (`Total Keyword`, `Total User`, `Unique User`, `Total Match`, `Total Not Match`, `Result Count`) displaying formatted numbers inside 101x34px white boxes.
- **BR-ADM-027 (Pagination & Export Toolbar):** 60px `#E2EDF4` bottom toolbar with:
  - `X Select` counter pill.
  - Rows per page selector: `[6, 10, 20, 50]`.
  - Circular numeric page navigation with `#1877F2` active circle, first/last jump buttons, and ellipsis `......`.
  - `X/Y` page fraction badge and `Total : {count}` counter.
  - `Go To` direct page jump form with input and Enter key listener.
  - One-click CSV export generation downloading RFC 4180 formatted spreadsheet files.
- **BR-ADM-028 (Popup Message Merchandising Modal):** Modal overlay displaying query metadata, user identifier, customer journey notes, and editable administrative notes for configuring search synonyms, catalog redirect links, and inventory procurement requests with Escape key and backdrop blur dismissal.

### 4.7. Product View Analytics Dashboard (`/dashboard/product-view-analytics`)
- **BR-ADM-029 (Top Hero KPI Banner & 8 Metric Cards):** 270px gradient container (`linear-gradient(135deg, #1877F2 0%, #822DFF 100%)`) featuring `Active Product : 1250` context badge, title, subtitle, and 8 white metric cards (`Total View` [2450 up], `Unique Visitor` [3650 up], `Device` [2150 up], `Engagement / View` [750 down], `Add to Cart (Active)` [1245 down], `Add to Wish Ratio` [1245 down], `Order Ratio` [24150 up], `Bounce Rate` [6.50% up]).
- **BR-ADM-030 (Analytics View Pill Navigation Bar):** 75px white container card with 5 rounded pill tabs (`Time Graph` active in `#1877F2`, `Product Base`, `Category Base`, `Comparison Base`, `Visitor Base`) providing instant view switching.
- **BR-ADM-031 (Dark Multi-Series Spline Area Chart):** 600px `#14141C` dark card with 3 cubic-bezier spline curves (`Total View` `#8979FF`, `Unique Visitor` `#FF928A`, `Add to Cart Count` `#3CC3DF`), 3-tier SVG glow filters, 30% to 5% area gradients, hollow `#1A1F26` nodes, 10 horizontal and 13 vertical dashed gridlines, 4-way timeframe switcher (`Daily`, `Weekly`, `Monthly`, `Yearly`), crosshair guideline, and hover glass tooltip with dynamic cart conversion calculation.
- **BR-ADM-032 (Sub-Views & Intent Analytics):** Structured sub-views rendering SKU performance tables, category engagement cards, product cohort comparisons, and visitor device breakdowns.
- **BR-ADM-032A (Product Base Tab View & Merchandising Matrix):** High-density `1341 × 941` Figma-accurate analytics view accessible via the `"Product Base"` tab on `/dashboard/product-view-analytics`:
  - **Section A (Top Filter & Search Control Card):** `max-w-[1080px]` white card (`border-[#9CA3AF]`, `rounded-[5px]`) with 700px search input (`"Search By Keyword"`), 250px sort dropdown with 6 sorting options (`Default`, `Highest View`, `Highest Order`, `Highest Wish`, `Highest Cart`, `Trend High-Low`), and 65px rounded-full sub-tab track featuring 5 filter pills (`All Product` active `#1877F2`, `Top View`, `Engagement`, `High Perform`, `Low Perform`).
  - **Section B (Synchronized Table Grid & 119px Product Row Cards):** `min-w-[1200px]` responsive grid (`grid-cols-[90px_90px_minmax(320px,1.8fr)_135px_155px_105px_105px_95px_105px_60px]`) matching the 10-column header bar with 119px product row cards displaying checkbox & SN badge, 69x69px thumbnail box with SKU `#P2026`, 5-line product metadata stack with price/offer pill (`250` current, `300` regular, `৳`, `11` blue offer, `11` secondary, quick edit), View/Full View (`350 / 250`), Visitor/Avg Engage (`350 / 250`), Add to Wish (`125`), Add to Cart (`105`), Order pill (`23`), V-Trend (`12.5%` green/red), and action button.
  - **Section C (Summary Totals Strip):** Floating 90px `#F9FAFB` card with horizontal divider and 7 white 101x34px value boxes displaying `Total View` (1214), `All View` (950), `Visitor/Avg Eng` (1214, 1023), `Add to Wish` (2450), `Add to Cart` (2450), and `Order Value` (2450).
  - **Section D (Pagination & Export Toolbar):** 60px `#E2EDF4` bottom toolbar with `X Select` counter box (default `2 Select`), rows-per-page dropdown (`[10, 20, 50]`), circular page navigation with active `#1877F2` circle and ellipsis, current/total fraction box (`3/25`), total count label (`Total : 130`), `Go To` direct jump input, and client-side CSV export trigger (`FileSearch` icon).

### 4.8. Product Analytics & Catalog Engagement Matrix (`/dashboard/product-analytics`)
- **BR-ADM-033 (Top Search, View Mode Tabs & Sort Header):** 1341px max-width container header featuring 300px search pill input (`Search by product`), 200px sort dropdown, and 5 view mode tabs (`All Product` active `#1877F2`, `Top Product`, `Low Product`, `Trending`, `Comparison`) with auto-scroll and instant filtering.
- **BR-ADM-034 (Secondary Control & Filter Toolbar):** Master checkbox with bulk selection synchronization, active sort indicator chip, Min/Max View filter pill, Price Range filter pill, Category/Subcategory chip, and Out-of-Stock (`#FF3300`) and Active Only (`#25D366`) status toggles.
- **BR-ADM-035 (119px 5-Column Product Analytics Cards):** High-density product row cards (`bg-white`, `border border-[#E2E8F0]`, `rounded-[5px]`) structured across 5 distinct visual columns:
  - Column 1: Custom square selection checkbox (`24.5 × 25.7px`) and row index badge (`25 × 26.2px`, `#F1F4F7`).
  - Column 2: `69 × 69px` preview box in `#F2F2F2` with category fallback icon and centered `#Product206` tag underneath.
  - Column 3: Product title (bold, hover blue), brand subtitle (`Bajaj Auto (MDR)`), SKU and stock count, and `300px × 25px` subcategory/variant pill bar with `#0059FF` badge count `11` and right chevron.
  - Column 4: Engagement metrics stack displaying `View / Unique` (`330 / 330`) and `Sales / View` (`180 / 330`).
  - Column 5: Conversion metric stack displaying `Order Ratio` (`180.5`), trend pill (`#25D366` up / `#FF3300` down with arrow icon), and action circular button opening drilldown drawer.
- **BR-ADM-036 (Summary Statistics Strip):** 90px `#F9FAFB` container with 7 white metric pill boxes (`101 × 34px`) displaying Total View (`12,214`), Unique Visitors (`19,385`), Average Reach (`29,854`), View Ratio (`19,385`), Sales Ratio (`12,214`), Order Ratio Sum (`19,385`), and Order Ratio Net (`19,384`).
- **BR-ADM-037 (Pagination & CSV Export Toolbar):** 60px `#E2EDF4` bottom toolbar with selected items counter circle (`24`), results counter (`Showing 1 - 6 of 10`), circular page navigation buttons with active `#1877F2` circle, quick `Go To` page jump form, and client-side CSV export trigger.
- **BR-ADM-038 (Slide-Over Product Detail Drawer):** Slide-over inspection drawer with comprehensive SKU breakdown, variant specs, and deep link to `/dashboard/product-view-analytics?productId=...`.

### 4.9. Dashboard Analytics & Activity Widgets (`/`)
- **BR-ADM-039 (Two-Column Layout Architecture):** 1084px centered grid (`grid-cols-1 xl:grid-cols-2 gap-10`) dividing primary activity queues (left 520px column) from national geographic demographic density (right 520px column) with soft elevation (`shadow-[0_2px_10px_rgba(0,0,0,0.06)]`).
- **BR-ADM-040 (Latest Search Activity Matrix):** 380px white card displaying top 10 search queries with direct query links, matching product counts, hit volume, and a "View All" pill link to `/dashboard/search-analytics`.
- **BR-ADM-041 (Latest Reviews Moderation Card):** 525px white card displaying 5 stacked 89px product review cards featuring 39x39px thumbnails, SKU `#P2026`, product title, 5-star rating (filled in `#28A8E7`), customer comment snippet, customer name, date/time, and Approved (`#22B573`) vs Pending (`#FF00FF`) status pills.
- **BR-ADM-042 (Latest Questions Support Card):** 525px white card displaying 5 stacked 89px cards featuring 39x39px thumbnails, SKU, product title, bold cyan "Q ?" indicator (`#28A8E7`), customer inquiry snippet, customer name, timestamp, and moderation status pills.
- **BR-ADM-043 (Interactive Bangladesh Demographic Map Frame):** 500x597px vector SVG map with `#46BCEC` border, 8 division boundary paths, river system lines, Bay of Bengal coastal markers, 23x30px custom teardrop map pins with hover tooltips, and bidirectional synchronization with the breakdown table.
- **BR-ADM-044 (Division & District Breakdown Accordion):** 40px vertical cadence breakdown list with circular expand chevrons, division order counts, 100px progress bars, percentage shares, expandable district sub-panels, and a "Divisions" vs "Districts" pill view toggle.

### 4.10. Interactive Bangladesh Vector Map Engine (`BangladeshMap.tsx` / `CustomersDemographicCard.tsx`)
- **BR-ADM-045 (Exact Frame Geometry & Strict Clipping):** `504 × 601` viewBox (`width="504" height="601"`), responsive `max-w-[504px] mx-auto`, outer drop shadow `filter: drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.25))`, inner canvas rect `x="2" y="1" width="500" height="597" rx="10"` in `#F4F8FB`, border rect `x="3" y="2" width="498" height="595" rx="9"` with `stroke="#46BCEC" strokeWidth="2"`, and strict clipping via `<clipPath id="bd-map-clip">`.
- **BR-ADM-046 (Administrative Vector Geometry & D3 Mercator Projection):** 129 KB official GeoJSON dataset of 64 districts and 8 divisions dynamically projected via `d3-geo` `geoMercator().fitExtent([[margin, margin], [500-margin, 597-margin]], targetCollection)`. Base landmass in `#E4EFF7`, districts with orders in `#D6E7F5`, district borders in `stroke="#FFFFFF" strokeWidth={0.75}`, division borders in `stroke="#9EC5E5" strokeWidth={1.25}`, hover fill `#BAE6FD`, active/selected division fill `rgba(24, 119, 242, 0.22)` with `#1877F2` 1.5px outline stroke.
- **BR-ADM-047 (Custom Teardrop Pins & Manual Centroid Offsets):** 23px × 30px SVG teardrop markers (`fill="#1877F2" stroke="#FFFFFF" strokeWidth="1.25"`) with 4.2px white center circle, 1.22x hover scale, and pulsing halo ring. Geometric centroids adjusted via `MANUAL_CENTROID_OFFSETS` for coastal/riverine regions (Barishal, Chattogram, Khulna, Bhola, Patuakhali, Cox's Bazar).
- **BR-ADM-048 (Floating Top-Right Controls & Edge-Aware Tooltips):** Top-right controls with Zoom In (`+`), Zoom Out (`-`), and Reset (`RotateCcw`). Edge-aware floating tooltip displaying entity name, parent division, order count, percentage share, and mini progress bar.
- **BR-ADM-049 (Bidirectional Map-List Synchronization):** Hovering or clicking a district or division on the map highlights and scrolls the corresponding item in the demographic breakdown list; hovering or clicking a division accordion row zooms the map projection and highlights the division's polygon and constituent pins.

### 4.11. Customer Analytics Dashboard (`/analytics/customer`)
- **BR-ADM-050 (Hero KPI Banner with 8 Metrics):** 270px gradient hero card (`linear-gradient(135deg, #1877F2 0%, #822DFF 100%)`) featuring centered title (`Customer Analytics & Behavioral Funnel`), subtitle in `#CCFFFF`, and 8 white KPI cards (`h-[75px]`, `rounded-[5px]`) displaying `Total Customers` (`12,450`), `New Customers` (`1,250`), `Returning Rate` (`68.4%`), `VIP Customers` (`450`), `Average Order Value` (`৳ 3,850`), `Cart Abandonment` (`32.1%`), `Total Revenue` (`৳ 4,850,000`), and `Customer Retention` (`84.2%`) with green `#25D366` (`ArrowUpRight`) / red `#FF3300` (`ArrowDownRight`) trend indicators and previous period comparators.
- **BR-ADM-051 (Primary 4-Pill Tab Bar):** Centered white navigation card (`border border-[#4B5563] rounded-[10px] px-8 py-4`) with 4 pill options (`Time Graph` active `#1877F2`, `Product Base`, `Category Base`, `Customer Base`).
- **BR-ADM-052 (Dark Spline Funnel & Revenue Timeline):** 360px dark `#1A1F26` spline area chart card featuring 3 series: `Total View` (`#3CC3DF`), `Total Order` (`#FF928A`), and `Total Order Value` (`#8979FF`) rendered with Catmull-Rom cubic bezier curves, SVG glow filters, linear gradient fills, series toggles in legend, 3-way granularity (`Daily`, `Weekly`, `Monthly`), period dropdown (`Yearly`, `Last 30 Days`, `Last 7 Days`, `Today`), dual Y-axis scaling (counts on left, ৳ on right), and hover crosshair glass tooltip.
- **BR-ADM-053 (Product Base Funnel & Conversion Analytics Table):** Search and 6-funnel filter bar (`All Product`, `Wish List`, `Add to Cart`, `Checkout`, `Order`, `Cancel`), 10-column table header, and 119px product row cards with 5-line metadata, price/offer pill, and engagement funnel metrics.
- **BR-ADM-054 (Category Performance & Inventory Analytics Table):** Category aggregation table showing Category Name, Products Count, View / Full View, Add to Wish, Total Cart, Total Order, Order Value in BDT (`৳`), Cancelled, and Conversion % with positive/negative trend pills.
- **BR-ADM-055 (Customer Segmentation & Cohort Performance):** Customer cohort view with sub-pills (`All Customers`, `New Customers`, `Returning`, `VIP / High Value`, `At Risk`), search input, customer cards with avatar and segment tag, order volumes, lifetime value in BDT (`৳`), cancellation count, and last active timestamp.
- **BR-ADM-056 (Standardized Summary Footer & Pagination Bar):** 7-box summary card (`CustomerSummaryFooterCard`) displaying Total View / Full View, Add to Wish, Visitor / Avg Eng Time, Total Cart, Order Value, Total Order, Total Cancel, paired with standardized pagination toolbar (`AnalyticsPaginationFooter`) with `X Select` box, page size dropdown (`[10, 20, 50]`), circular buttons, fraction box, and RFC 4180 CSV export trigger.

### 4.12. Customer Engagement Analytics Dashboard (`/statistics/customer-engagement` & `/analytics/customer-engagement`)
- **BR-ADM-057 (Feature Overview & Business Objective):** Provides granular visibility into interactive user behavior, sentiment signals, and micro-conversions across the Circuit Point BD storefront. Tracks how visitors interact beyond passive browsing through likes, inquiries, ratings, reviews, shares, and direct support conversations.
- **BR-ADM-058 (Hero KPI Summary Banner & Mathematical Formulations):** 1084px container layout with linear gradient `#1877F2` to `#822DFF`, pill badge `Active Product: 1250`, title `Customer Engagement Analytics`, subtitle `Deep dive into user behavior and conversions` (`#CCFFFF`), and 8 white KPI cards (`h-[75px]`, `rounded-[5px]`):
  1. `Active Product`: Total unique catalog SKUs actively published (`1,250`).
  2. `Unique Visitor`: Distinct visitor sessions (`2,450`). Formula: `((Current - Prev) / Prev) * 100% = +12.66% ↗`, comparison period value `563` (`#808080`).
  3. `Total Order`: Successfully placed order transactions (`650`). Formula: `((Current - Prev) / Prev) * 100% = -6.50% ↘`, comparison value `563`.
  4. `Love / Like`: Positive reaction taps on products/bundles (`2,450`). Formula: `+12.66% ↗`, comparison value `563`.
  5. `Question`: Pre-sale technical and hardware compatibility inquiries (`1,500`). Formula: `+12.66% ↗`, comparison value `563`.
  6. `Rating / Star`: 1-5 star product quality ratings submitted (`650`). Formula: `+12.66% ↗`, comparison value `563`.
  7. `Review`: Verified buyer textual testimonials and review write-ups (`350`). Formula: `-6.50% ↘`, comparison value `563`.
  8. `Share / Call`: Social media shares (WhatsApp/FB/LinkedIn) and phone call triggers (`123`). Formula: `+12.66% ↗`, comparison value `563`.
  9. `Message`: Live chat and omnichannel customer messaging threads (`5,150`). Formula: `-6.50% ↘`, comparison value `563`.
- **BR-ADM-059 (Category Filter Bar & Interaction Modes):** Full-width white bar (`border border-[#4B5563] rounded-[5px] p-3.5`) featuring 4 rounded-full pill buttons:
  - `Time Graph`: Displays macro engagement velocity and trend curves.
  - `Product Base`: Surfaces SKU-level engagement matrix (Unique Visitors, Orders, Love/Likes, Questions, Rating/Reviews, Engagement Score).
  - `Category Base`: Groups interactions by catalog taxonomy (Dev Boards, Sensors, Robotics, Single Board Computers).
  - `Customer Base`: Analyzes behavioral cohorts (Robotics Clubs, STEM Students, B2B Engineers, Casual Shoppers).
- **BR-ADM-060 (Dark Mode Multi-Series Spline Area Chart):** Dark card (`#14141C`, `rounded-[10px]`, `p-7`) with title `Sales Analytics`, interactive 3-series legend toggles (`Unique Visitor` `#8979FF`, `Total Order` `#FF928A`, `Love Like Count` `#3CC3DF`), 4-way timeframe switcher (`Daily`, `Weekly`, `Monthly`, `Yearly`), cubic monotone spline curves, SVG glow filters, 30% to 5% area gradients, dashed gridlines, Y-axis scaled from 10 to 100 in steps of 10, default Yearly X-axis with design tool nodes (`Figma`, `Sketch`, `XD`, `PS`, `AI`, `CorelDRAW`, `InDesign`, `Canva`, `Webflow`, `Affinity`, `Marker`, `Figma`), and hover crosshair glass tooltip.

### 4.13. Product Base Engagement & Inventory Management Table View (`/dashboard/product-base` & `/analytics/product-base`)
- **BR-ADM-061 (High-Density Top Control & Filter Architecture):** 1080px container, `rounded-[5px]`, `border border-[#9CA3AF]`, `bg-white`:
  - Top Row: 700px search input (`rounded-full`, `bg-[#F9FAFB]`, `border-[0.5px] border-[#9CA3AF]`, placeholder `"Search By Keyword"` in `#BFBFBF` with right search icon) and 250px sort dropdown (`bg-[#F9FAFB]`, chevron icon).
  - Bottom Row: Full-width pill container (`h-[65px]`, `rounded-[32.5px]`, `bg-[#F9FAFB]`, `p-2.5`) with 7 pill buttons (140x45px, `border border-[#9CA3AF]`): `"All Product"`, `"Product Base"` (ACTIVE by default: `#1877F2`, white text), `"Question"`, `"Rating"`, `"Review"`, `"Share/Call"`, `"Message/Call"`.
- **BR-ADM-062 (Data Table Header & 9-Column Alignment):** 42px header bar in `#F9FAFB` (`border border-[#9CA3AF]`, `rounded-[3px]`) with Col 1: 24x24px checkbox, Col 2: SN, Col 3: Img + Name (Category + SKU + Price + Stock), Col 4: View / Full View, Col 5: Rating, Col 6: Review, Col 7: Share, Col 8: Message/Call, Col 9: Action.
- **BR-ADM-063 (119px Product Row Cards & Inline Price/Stock Editing):** Repeating 119px cards (`rounded-[5px]`, `border border-[#E2E8F0]`, `px-5 py-3`) with:
  - 24x24px checkbox and 25x26px index badge in `#F1F4F7`.
  - 69x69px thumbnail with mountain/sun vector line-art and bold `#P2026` SKU tag.
  - 5-line details stack (Title, Breadcrumbs, Sub-specs, Category, and 300x25px pricing/stock pill).
  - Interactive inline pricing & stock editor triggered via pencil icon, allowing immediate editing of current price, original price, active stock, and secondary stock.
  - Performance columns: View/Full View (`350 / 250`), Rating (`1250`), Review (`950`), Share (`125`), Message/Call (`105`).
  - Actions: 60x30px pill badge with action count (`23`) and 30x30px circular edit button.
- **BR-ADM-064 (Aggregate Summary Strip & 7 Metric Boxes):** 90px `#F9FAFB` card (`rounded-[5px]`, subtle drop shadow `0px 0px 1px rgba(0,0,0,0.2)`) divided by 1px solid `#4D4D4D` line, featuring top metric labels and bottom 7 white 101x34px value boxes displaying `1214`, `950`, `1214`, `1023`, `2450`, `2450`, `2450`.
- **BR-ADM-065 (Bottom Pagination & RFC 4180 CSV Export Toolbar):** 60px `#E2EDF4` footer (`rounded-[5px]`, `px-6`) with dynamic `"X Select"` pill (initialized to `"2 Select"`), page size dropdown (`10`), first/last/numbered page navigation (Page 1 active `#1877F2`, Page 2, 3, ellipsis, Page 25), fraction indicator (`3/25`), total count (`Total: 130`), jump input box (`w-[75px]`), and 40px circular CSV export button.

### 4.14. Product Stock Report & Inventory Threshold Telemetry (`/statistics/stock` & `/dashboard/stock-report`)
- **BR-ADM-066 (Gradient Hero Banner & KPI Summary Strip):** 1080px max-width, `h-[180px]`, `rounded-[10px]`, linear gradient `linear-gradient(112deg, #1877F2 0%, #822DFF 100%)`, `px-7 py-5`:
  - Top Header: Left pills `Total Product: 1250` and `Inactive Product: 50` (`w-[150px]`, `h-[20px]`, `rounded-[9px]`, `bg-white/20`, text `11px` white); Center title `Product Stock Report` (`text-[22px] font-bold text-white`) and subtitle `Real-time management & tracking` (`text-[12px] text-[#CCFFFF]`).
  - 6 KPI Cards Row: 6 cards (`w-[150px]`, `h-[80px]`, `rounded-[10px]`, bottom pill `130x30px`):
    - `Active Product`: `bg-white`, pill `bg-[#EEEEEE]` with `2450` (`text-[18px] font-bold text-[#585858]`).
    - `In Stock`: `bg-white`, pill `bg-[#E8FFEA]` with `2150` (`text-[18px] font-bold text-[#25D366]`).
    - `Low Stock`: `bg-white`, pill `bg-[#DBE5FF]` with `450` (`text-[18px] font-bold text-[#0059FF]`).
    - `Stock Out`: `bg-white`, pill `bg-[#FFEAE8]` with `26` (`text-[18px] font-bold text-[#FF3300]`).
    - `Below Qty`: `bg-white/75`, dashed border, interactive input pill with placeholder `Input` filtering table dynamically for `stock <= belowQty`.
    - `Above Qty`: `bg-white/75`, dashed border, interactive input pill with placeholder `Input` filtering table dynamically for `stock >= aboveQty`.
- **BR-ADM-067 (Search, View Mode & Category Filter Bar):** 1080px max-width, `h-[65px]`, `rounded-[5px]`, `bg-white`, `border border-[#9CA3AF]`, `px-5`:
  - 400px search input (`rounded-full`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`, placeholder `"Search By ID or Name or SKU"`, right magnifying glass `#4D4D4D`).
  - Mode Switcher: 2 rounded-full 153x40px pills (`All Product` active `#1877F2` vs `Category Base` inactive).
  - 230px category dropdown (`rounded-full`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`).
- **BR-ADM-068 (Stock Data Table Header & 11-Column Alignment):** 1080px max-width, 40px height, `rounded-[2px]`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`: Col 1: 24.5x25.7px checkbox, Col 2: SN, Col 3: P.ID, Col 4: Image, Col 5: Product Name, Col 6: Price, Col 7: Stock, Col 8: Status, Col 9: T-Sold, Col 10: Action, Col 11: Edit.
- **BR-ADM-069 (100px Product Stock Row Cards & Dynamic Recalculation):** Repeating 100px cards (`rounded-[5px]`, `bg-white`, `border-[0.5px] border-[#E2E8F0]`):
  - Checkbox (24.5x25.7px) + SN badge (25x26px `#F1F4F7`).
  - P.ID `#P2026` (`text-[15px] font-bold text-[#585858]`).
  - Image placeholder (49x49px `#F1F4F7`, minimal sun-and-hills line art).
  - 4-line product details stack (Title, Breadcrumbs, Category, SKU).
  - Price: Current price `250`, original price `300` (line-through), `৳` symbol, 30px circular edit button.
  - Stock Count: Dynamic stock number (Low stock: `11` in `#0059FF`, Stock out: `0` in `#FF3300`, In stock: `26` in `#25D366`) with 30px circular quick edit button.
  - Automatic status recalculation: Inline stock edit recalculates stock color and status pill (`In Stock` `#E8FFEA`/`#25D366`, `Low Stock` `#DBE5FF`/`#0059FF`, `Stock Out` `#FFEAE8`/`#FF3300`).
  - T-Sold: `125` (`text-[15px] font-bold text-[#585858]`).
  - Action Toggle Switch: 60x30px pill switch with 26px circular `#25D366` green knob toggling active/inactive catalog status.
  - Edit Button: 30x30px circular button with `#777777` pencil icon.
- **BR-ADM-070 (Bottom Pagination & RFC 4180 CSV Export Toolbar):** 1080px max-width, 60px height `#E2EDF4` footer (`rounded-[5px]`, `px-7`):
  - Left: `"2 Select"` pill (`150x42px`), page size dropdown (`100x42px`, options `[10, 20, 50]`).
  - Center: 40px circular buttons (First page `|<`, Page 1 active `#1877F2`, Page 2, 3, ellipsis, Page 25, Last page `>|`).
  - Right: Fraction badge box `"3/25"`, `"Total: 130"`, `"Go To"` jump input, and 40px circular CSV export button.

### 4.15. Coupon Performance & Redemption Telemetry (`/statistics/coupon`, `/dashboard/coupon-analytics`, `/analytics/coupon`)
- **BR-ADM-071 (Gradient Hero Banner & 8-Card KPI Grid):** 1080px max-width, `h-[270px]`, `rounded-[10px]`, linear gradient `linear-gradient(112deg, #1877F2 0%, #822DFF 100%)`, `px-[30px] pt-[20px] pb-[20px]`:
  - Top Header: Left pill `Active Product: 1250` (`175x20px`, `rounded-[9px]`, `bg-white/20`, text `11px` white); Center title `Coupon Analytics` (`text-[24px] font-bold text-white tracking-tight`) and subtitle `Track individual orders and coupon usage` (`text-[12px] text-[#CCFFFF]`).
  - 8 KPI Metric Cards Grid: `mt-[20px]`, `grid-cols-4`, `gap-x-[20px]`, `gap-y-[21px]`, card geometry `240x75px`, `rounded-[5px]`, `px-[20px] py-[12px]`:
    - Card 1: `Active Coupon` (`24`), `+12.66%` (#25D366 up-right arrow), comparison `563` (#808080).
    - Card 2: `Total Coupon` (`650`), `-6.50%` (#FF3300 down-right arrow), comparison `563` (#808080).
    - Card 3: `Coupon Order` (`2450`), `+6.50%` (#1877F2 delta, #25D366 up-right arrow), comparison `563` (#808080).
    - Card 4: `Coupon Discount` (`1500`), `+6.50%` (#1877F2 delta, #25D366 up-right arrow), comparison `563` (#808080).
    - Card 5: `Coupon Order` (`650`), `+6.50%` (#25D366 delta & up-right arrow), comparison `563` (#808080).
    - Card 6: `Total Order Value` (`350`), `+6.50%` (#25D366 delta & up-right arrow), comparison `563` (#808080).
    - Card 7: `Coupon User` (`350`), `+6.50%` (#25D366 delta & up-right arrow), comparison `563` (#808080).
    - Card 8: `Total Order User` (`350`), `bg-white/75`, `+6.50%` (#25D366 delta & up-right arrow), comparison `563` (#808080).
- **BR-ADM-072 (Search, Sort & View Mode Switcher Control Card):** 1080px max-width, `h-[155px]`, `rounded-[5px]`, `bg-white`, `border border-[#9CA3AF]`, `p-[10px]`:
  - Keyword Search Pill: `w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4`, placeholder `"Search By Keyword"` (`text-[13px] text-[#9CA3AF]`), right magnifying glass `#4D4D4D`.
  - Sort Dropdown Pill: `w-[250px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-5`, label `"Short By"` (`text-[13px] text-[#9CA3AF]`), right downward chevron (`#4D4D4D`).
  - View Switcher Sub-bar: `w-[1060px] h-[65px] rounded-full bg-[#F9FAFB] px-[61px]`:
    - 3 rounded-full 249.5x44.5px pill tabs: `Bar Graph` (Active: `#1877F2` with `#4D4D4D` border, white text), `Details` (Inactive: white, `#9CA3AF` border, `#4D4D4D` text), `Summary` (Inactive: white, `#9CA3AF` border, `#4D4D4D` text).
- **BR-ADM-073 (Vertical Bar Chart Highlighting Peak Used Coupon Code):** 1080px max-width, `h-[367px]`, `rounded-[4px]`, `bg-[#F8FAFC]` (Slate 50), bottom shadow `0px 1px 1px rgba(0,0,0,0.25)`, `p-[4px]`:
  - 5-column vertical bar chart: 5 bars x 211.2px width with 4px horizontal gaps, `rounded-t-[2px]`, bottom-aligned.
  - Standard Usage Coupons (Bars 1–4): Soft mint green `#BBF7D0`, heights proportional (e.g. `WELCOME10` 142 uses / 57px, `FLASH15` 215 uses / 85px, `STUDENT20` 190 uses / 76px, `FREESHIP` 230 uses / 91px).
  - Highest Used Coupon (Peak Bar 5): Vibrant emerald green `#22C55E`, full height 359px (100%), e.g. `MEGA2026` 910 uses.
  - Peak Callout Badge: Crisp `"Highest Used"` badge callout with coupon code & total redemptions.
  - Interactive Hover Tooltip: Displays coupon code, campaign, exact redemptions, total discount given, and order revenue generated.
- **BR-ADM-074 (Coupon Details Breakdown Table Sub-View):** Filterable and sortable high-density table displaying Coupon Code, Campaign Name, Type, Discount Rate, Min Spend, Total Redemptions, Total Discount Paid, Generated Revenue, Expiry Date, and Status (`Active` vs `Expired`).
- **BR-ADM-075 (Coupon Summary & Campaign ROI Analytics Sub-View):** Aggregated metrics displaying Campaign ROI (`815%`), Coupon Conversion Rate (`14.8%`), Avg Order Value with Coupon (`৳1,092`), Total Revenue Generated (`৳2,677,200`), Customer Cohort Distribution, and Strategic Campaign Takeaways.

### 4.16. Customer Engagement Product Base Tab & Merchandising Matrix (`/statistics/customer-engagement`)
- **BR-ADM-076 (Top Search, Sort & 7-Pill Sub-Tab Switcher Card):** Aligned to 1080px container, `min-h-[155px]`, `rounded-[5px]`, `bg-white`, `border border-[#9CA3AF]`, `p-5`:
  - Keyword Search: 700px pill input (`h-[40px]`, `rounded-full`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`, placeholder `"Search By Keyword"` in `#BFBFBF`, right magnifying glass `#4D4D4D`).
  - Sort Dropdown: 250px pill dropdown (`h-[40px]`, `rounded-full`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`, label `"Sort By"` with chevron `#4D4D4D`, options: Default, Most Viewed, Most Loved, Most Questions, Highest Rating, Most Reviews, Most Shared, Most Messages/Calls).
  - 7 Interactive Sub-Tab Pills: 1060px rounded-full `#F9FAFB` sub-bar housing 140x45px pills for `All Product`, `Love / Like` (default active: `#1877F2` with white text), `Question`, `Rating`, `Review`, `Share`, and `Message/Call`.
- **BR-ADM-077 (1340px Product Engagement Data Table):** Full-width 1340px table with 42px `#F9FAFB` header (`border border-[#9CA3AF]`):
  - 12-Column Grid: Checkbox (`48px`), SN (`45px`), Img (`95px`), Name & Metadata (`flex-1 min-w-[330px]`), View / Full View (`130px`), Love (`80px`), Question (`90px`), Rating (`85px`), Review (`85px`), Share (`80px`), Message/Call (`110px`), Action (`70px`).
  - Master Checkbox: Select-all / deselect-all toggle with indeterminate visual state.
- **BR-ADM-078 (Repeating 119px Product Engagement Row Cards & Inline Price/Stock Quick Edit):**
  - Checkbox (`24x26px`), SN badge (`25x26px #F1F4F7`), 69x69px thumbnail box with `#P2026` ID tag.
  - Name Stack: 2-line title, SKU in `#BFBFBF`, clickable category line, and 300x25px `#F1F4F7` rounded-full price/stock pill.
  - Inline Quick Edit Popover: Triggered by `SquarePen` inside pill, allowing live updates to Current Price (250), Original Price (300), Active Stock (11), and Reserved Stock (11).
  - Metrics: View/Full View (`350 / 250`), Love (`1250`), Question (`950`), Rating (`125`), Review (`105`), Share (`23`).
  - Message/Call Pill: 60x30px `#F1F4F7` pill (`23`) opening modal breakdown of direct messages vs call hotline inquiries.
  - Action Button: 30x30px `#F1F4F7` circular button opening product engagement inspection dialog.
- **BR-ADM-079 (Engagement Summary Metrics Card):** 1080px max-width, 90px `#F9FAFB` container (`shadow-[0_0_1px_rgba(0,0,0,0.2)]`, `px-5 py-2.5`):
  - Top 5 Labels: `Total View / Full View`, `Visitor / Avg Engage`, `Add to Wish`, `Add to Cart`, `Order Value`.
  - Divider: 1px horizontal line (`border-t border-[#4D4D4D]`).
  - Bottom 7 Crisp White 101x34px Value Boxes: `1214`, `950`, `1214`, `1023`, `2450`, `2450`, `2450`.
  - Dynamic Aggregation: Recalculates dynamically based on currently selected or filtered rows.
- **BR-ADM-080 (Bulk Action, Pagination & CSV Export Footer):** 1080px max-width, 60px `#E2EDF4` footer (`rounded-[5px]`, `px-[30px]`):
  - Bulk Action Dropdown: 150x42px white button displaying selected count (e.g. `"2 Select"`) with actions (Export Selected, Archive, Update Stock).
  - Page Size Dropdown: 100x42px white button with options `[10, 25, 50, 100]`.
  - Circular Pagination: 40x42px circular buttons (First `|<`, Page 1 active `#1877F2`, Page 2, 3, ellipsis, Page 25, Last `>|`).
  - Fraction Badge (`3 / 25`), `"Total: 130"`, `"Go To"` page jump input (submits on Enter), and 40x42px circular CSV Export button.

### 4.17. Coupon Details & Summary Views with Shared Footer Telemetry (`/statistics/coupon`)
- **BR-ADM-081 (Coupon Shared Bottom Summary Metrics Footer Card):** 1080px max-width, `h-[90px]`, `bg-[#F9FAFB]`, `rounded-[5px]`, `shadow-[0_0_1px_rgba(0,0,0,0.25)]`, `px-6 py-2.5`, vertical stack with horizontal divider:
  - Top Labels Row: `grid-cols-[150px_150px_240px_280px]` displaying `Total Coupons`, `Total Usage`, `Total Discount / Order Value`, `Total Customer / Unique Customer` in `text-[13px] font-medium text-[#4D4D4D]`.
  - Horizontal Divider: `1px` solid divider line in `#4D4D4D`.
  - Bottom White Value Boxes Row: 6 crisp white boxes (`101x34px`, `rounded-[5px]`, `text-[16px] font-bold text-[#4D4D4D]`) displaying `12`, `1214`, `1214`, `32101`, `1214`, and `1014`. Dynamically recalculates totals when table row checkboxes are selected.
- **BR-ADM-082 (Coupon Details Tab Top Scrollable Coupon Cards Grid):** 1080px max-width, `h-[350px]`, `bg-white`, `rounded-[10px]`, `p-[20px]`, overflow-y auto with custom `#AAAAAA` scrollbar:
  - 5-Column Card Grid: `grid-cols-5`, `gap-[10px]`, card geometry `w-full h-[150px]`, `rounded-[10px]`, `p-[16px]`.
  - Interactive Card States: Inactive in `#55749C`; Active / Selected in `bg-gradient-to-br from-[#28A8E7] to-[#B357FF]` with `ring-2 ring-[#28A8E7]/40` and drop shadow.
  - Card Layout: Coupon code (`text-[18px] font-extrabold text-white`), title (`text-[12px] font-medium text-[#CCFFFF]`), and 3 key-value metric rows (`User`, `Discount`, `Order Value`) with font-bold values. Clicking toggles table filter by coupon code.
- **BR-ADM-083 (Coupon Details 12-Column Order Usage Table):** 1080px table with 42px `#F9FAFB` header (`border border-[#9CA3AF]`, `grid-cols-[44px_38px_92px_76px_112px_88px_72px_124px_76px_84px_124px_54px]`):
  - Row Cards: `min-h-[69px]`, `bg-white`, `border border-[#E2E8F0]`, `rounded-[5px]`, hover `border-[#9CA3AF]`.
  - Cells: 24x25px checkbox, 25x26px `#F1F4F7` SN badge, stacked time/date (`10:23:11 PM` / `05/06/2026`), clickable `#28A8E7` order ID (`#3026`), customer name & phone (`01845145632`), coupon code (`#KT2026`), 49x49px image thumbnail, 115x30px type pill (`bg-[#DBE5FF] text-[#0059FF]`), discount in `#FF3300`, order value, order status pill (`Delivered` `#E8FFEA`/`#25D366`, `Pending` `#F1F4F7`/`#4D4D4D`, `Cancel` `#FFEAE8`/`#FF3300`), and 40x30px action button with Eye icon opening modal.
- **BR-ADM-084 (Coupon Summary 10-Column Performance Table):** 1080px table with 40px `#F9FAFB` header (`border border-[#9CA3AF]`, `grid-cols-[44px_48px_190px_95px_75px_110px_95px_105px_145px_85px]`):
  - Row Cards: `min-h-[99px]`, `bg-white`, `border border-[#E2E8F0]`, `rounded-[5px]`.
  - Cells: Checkbox, SN badge, 3-line code and subtitle stack (`#CKT2026`, `First Time Discount`, `First Time Discount`), 75x30px type pill (`10%`), 49x49px image thumbnail, 75x30px total usage pill (`125`), total discount in `#FF3300` (`11000`), order value (`25300`), customer / unique customer side-by-side (`125` / `110`), and 68x30px action drill-down pill with green `ArrowUpRight` icon (`text-[#25D366]`).
- **BR-ADM-085 (Bi-Directional Tab & Filter Synchronization):**
  - Summary to Details Drill-down: Clicking `ArrowUpRight` in Summary tab immediately sets the active tab to `details` and activates that coupon code in the top cards grid.
  - Live Metric Recalculation: Selecting checkboxes in Details or Summary updates `<CouponSummaryFooterCard />` in real time, reverting to baseline numbers (`12`, `1214`, `1214`, `32101`, `1214`, `1014`) when deselected.

### 4.18. Free Shipping Analytics & Orders Management (`/statistics/free-shipping` & `/dashboard/free-shipping`)
- **BR-ADM-086 (Free Shipping Gradient Hero Banner & 8 KPI Metric Cards):** 1080px max-width, `rounded-[10px]`, `p-[24px_30px]`, linear gradient `linear-gradient(135deg, #1877F2 0%, #822DFF 100%)`:
  - Header Row: Left status pills (`Active Products: 1250`, `Free Shipping: 2250` in `bg-white/20 text-white rounded-full px-4 py-1 text-xs font-medium`), Center title (`Free Shipping Analytics` font-bold text-xl md:text-2xl) and subtitle (`Track shipping offers and customer savings` in `#CCFFFF`), Right threshold pills (`For Dhaka: 1250 BDT+`, `Bangladesh: 2500 BDT+`).
  - 8 KPI Cards Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6`, cards in `bg-white rounded-[5px] p-4 h-[78px] flex flex-col justify-between shadow-sm`:
    1. Free Shipping Order (`24`, `+12.66%` green up-right arrow, comparator `563`)
    2. Total Order (`650`, `-6.50%` red down-right arrow, comparator `563`)
    3. Free Order Value (`2450`, `+6.50%` green up-right arrow, comparator `563`)
    4. Total Order Value (`1500`, `+6.50%` green up-right arrow, comparator `563`)
    5. Free Ship User (`650`, `+6.50%` green up-right arrow, comparator `563`)
    6. Total Order User (`350`, `+6.50%` green up-right arrow, comparator `563`)
    7. Free Ship Discount (`1234`, `+6.50%` green up-right arrow, comparator `563`)
    8. Free Ship Product Sold (`51`, `-6.50%` red down-right arrow, comparator `563`)
- **BR-ADM-087 (Search, Sort & 4-Tab Switcher Card):** 1080px max-width, `bg-white border border-[#9CA3AF] rounded-[5px] p-5 space-y-5`:
  - Top Search Input: `flex-1 max-w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#4D4D4D]/50 px-5`, placeholder `"Search By Keyword"`, real-time filter across Order ID, customer, offer, and location.
  - Sort Dropdown: `w-[250px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#4D4D4D]/50 px-5`, options: `Newest First`, `Oldest First`, `Order Value: High to Low`, `Order Value: Low to High`, `Discount: High to Low`.
  - 4-Tab Switcher Bar: `bg-[#F9FAFB] rounded-full p-2.5 flex flex-wrap items-center justify-between gap-3`, 4 pills (`w-[225px] h-[44px] rounded-full text-sm font-semibold`): `Time Graph` (default active), `All Free Ship`, `Only Dhaka`, `All Bangladesh`.
- **BR-ADM-088 (Tab 1 Dark Frosted-Glass Sales Analytics Spline Chart):** Max-width 680px, `rounded-[15px] bg-[#121215]/90 backdrop-blur-xl p-6 text-white shadow-xl border border-white/10`:
  - 4-Way Timeframe Switcher: `Daily`, `Weekly`, `Monthly`, `Yearly` (`Yearly` default active in `bg-[#29292C] text-white`).
  - Dual Catmull-Rom Cubic Bezier Splines: Primary line (Free Shipping Order Value, peaking at 150K in Dec) and Secondary line (Shipping Discount Savings) rendered with gradient `#92FE9D` $\to$ `#00C9FF`, strokeWidth 2.2, subtle vertical gradient area glow, dashed gridlines, and interactive hover tooltip with crosshair guideline and glowing node markers.
- **BR-ADM-089 (Tabs 2, 3 & 4 10-Column Free Shipping Orders Data Table):** 1080px table with 42px `#F9FAFB` header (`border border-[#9CA3AF]`, `grid-cols-[44px_36px_96px_80px_minmax(220px,1.2fr)_130px_80px_90px_125px_55px]`):
  - Row Cards: `bg-white border border-[#E2E8F0] rounded-[5px] min-h-[69px] px-5 py-3 hover:border-[#9CA3AF]`.
  - Cells: Checkbox, SN, 2-line time/date (`10:23:11 PM` / `05/06/2026`), clickable `#28A8E7` order ID (`#3026`), Customer name + phone + `Free Shipping` pill (`bg-[#DBE5FF] text-[#0059FF]`), 2-line location (Area & District), Discount pill (`60 ৳` or `120 ৳`), Order Value, Order Status pill (`Delivered` `#E8FFEA`/`#25D366`, `Cancel` `#FFEAE8`/`#FF3300`, `Pending` `#F1F4F7`/`#4D4D4D`), and Eye action button opening quick-view modal.
- **BR-ADM-090 (Table Summary & Pagination Footer):** `bg-[#F9FAFB] rounded-[5px] p-4 border border-[#E2EDF4]`:
  - Top Metrics Row: `Total Order: 12`, `Total Discount: 1250 ৳`, `Total Customer: 12`, `Unique Customer: 12` (dynamically derived from selected checkboxes or active tab's filtered dataset).
  - Bottom Controls: Rows-per-page selector (`12`, `25`, `50`) and numeric page buttons (`1`, `2`, `3`...) with active highlight.

### 4.19. Flash Sale Insights & Campaign Management (`/statistics/flash-sale` & `/dashboard/flash-sale`)
- **BR-ADM-091 (Flash Sale Gradient Hero Banner & 8 KPI Metric Cards):** Full-width 1080px rounded container (`rounded-[10px]`), `bg-gradient-to-br from-[#1877F2] to-[#822DFF]`, `px-8 py-6` with centered title ("Flash Sale Insights", font-bold text-2xl text-white) and subtitle ("Real-time campaign performance and analytics", `#CCFFFF` text-sm):
  - 8 KPI Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6`, cards in `bg-white rounded-[5px] p-4 min-h-[75px] flex flex-col justify-between shadow-sm`:
    1. Flash Product: `24` | Right: `+63%` in `#25D366` with upward-right green arrow.
    2. Flash View: `650` | Right: `563` in `#808080` (no arrow).
    3. Flash Order: `2450` | Right: upward-right `#25D366` arrow + `6.50%` in `#1877F2`.
    4. Flash - Order: `1500` | Right: upward-right `#25D366` arrow + `6.50%` in `#1877F2`.
    5. Add to Cart: `650` | Right: upward-right `#25D366` arrow + `6.50%` in `#25D366`.
    6. Order Value: `350` | Right: `563` in `#808080` (no arrow).
    7. Flash Discount: `1234` | Right: upward-right `#25D366` arrow + `6.50%` in `#1877F2`.
    8. Conversion Ratio: `51%` | Right: downward-right `#FF3300` arrow + `6.50%` in `#FF3300`.
- **BR-ADM-092 (Filter & View Control Toolbar):** `bg-white border border-[#9CA3AF] rounded-[5px] px-5 py-2.5 flex flex-wrap items-center justify-between gap-4 mt-5 shadow-sm`:
  - Search Input: Pill-shaped (`rounded-full bg-[#F9FAFB] border border-[#9CA3AF] w-full sm:w-[380px] h-[42px] px-5`), placeholder `"Search By Code or Name"`, right-aligned `Search` icon.
  - View Mode Toggle Pills: `"Flash Summary"` button (`rounded-full h-[40px] px-7 font-semibold text-sm`, active `bg-[#1877F2] text-white`) and `"Flash Details"` button (`rounded-full h-[40px] px-7 font-semibold text-sm`).
  - Sort Dropdown: Pill-shaped (`rounded-full bg-[#F9FAFB] border border-[#9CA3AF] h-[42px] min-w-[200px] px-5`), options: `Newest First`, `Oldest First`, `Highest Order`, `Highest Product Value`, `Status`.
- **BR-ADM-093 (11-Column Campaign Data Table with Selectable Row Cards):** `min-w-[1040px]` horizontal overflow container with 42px `#F9FAFB` header (`border border-[#9CA3AF]`, grid `grid-cols-[40px_45px_160px_200px_120px_95px_75px_105px_115px_110px_60px]`):
  - Row Cards: `mt-2 bg-white border-2 border-[#E2E8F0] rounded-[5px] min-h-[70px] px-5 py-2.5 hover:border-[#1877F2]/50`.
  - Cells: Checkbox (Select all / row selection), SN badge (`25x26px #F1F4F7`), 2-line Campaign Name (`#4D4D4D font-bold`), C - Time (side-by-side start & end time/date stacks), Discount Type (pill badge `75x30px` + caption: `flat-purple` `"Flat"` / `"On Product"`, `pct-blue` `"% Pct"` / `"On Category"`, `flat-dark` `"Flat"` / `"On Product"`), Stock Count (inline ratio `30 / 30`), Order numeric value, T - Discount (`৳`), Product Value (`৳`), C - Status (`Scheduled` `#DBE5FF`/`#0059FF`, `Running` `#E8FFEA`/`#25D366`, `Expired` `#FFEAE8`/`#FF3300`, `Inactive` `#F1F4F7`/`#4D4D4D`), and rounded pill Action button (`40x30px bg-[#E8FFEA] text-[#25D366]`) with Eye icon.
- **BR-ADM-094 (Flash Details Expanded View & Campaign Quick Inspection Modal):**
  - Details View Mode: Exposes campaign code (`#FS-SUMMER26`) and SKU catalog count under the campaign title.
  - Detail Inspection Modal: Accessible via row Action button, displays full schedule timestamps, live stock depletion progress bar with percentage, commercial metrics (Orders, Total Discount, Product Value in BDT), and quick status toggle.
- **BR-ADM-095 (2-Tier Bottom Aggregate Summary Footer):** `mt-8 bg-[#F9FAFB] rounded-[5px] shadow-[0_0_2px_rgba(0,0,0,0.2)] px-6 py-4`:
  - Top Label Row: Column headers (`Total Campaign`, `Total Product`, `Total Order`, `Total Discount / Product Value`, `Current Stock / Flash Stock`) aligned over metric boxes.
  - 1px Divider: `border-t border-[#4D4D4D]/40 my-2.5`.
  - Bottom Metric Boxes: 101x34px crisp white pills displaying `5`, `12`, `220`, `1214 / 32101`, `255 / 1014`, recalculating dynamically upon row checkbox selection or search filtering.

### 4.20. Package Discount Insights & Bundle Management (`/statistics/package-discount` & `/dashboard/package-discount`)
- **BR-ADM-096 (Gradient Hero Banner & 8-Card KPI Grid):** Max-width 1080px, `h-[270px]`, `rounded-[10px]`, `bg-gradient-to-br from-[#1877F2] to-[#822DFF]`, `px-[30px] pt-[18px] pb-[20px]`:
  - Header Row: Top-left metadata pill (`200x20px`, `rounded-[9px]`, `bg-white/20`, `"Total Package Number: 1250"` text-[11px] font-medium text-white) and center title block ("Package Discount Insights", text-[24px] font-bold text-white; subtitle "Real-time analytics and performance tracking", text-[12px] text-[#CCFFFF]).
  - 8 KPI Grid: `mt-[20px]`, `grid-cols-4`, `gap-x-[20px] gap-y-[21px]`, cards in `w-[240px] h-[75px] rounded-[5px] bg-white px-[20px] py-[12px] shadow-sm`:
    1. Package Number: `240` | Up-right arrow (`#25D366`), `12.66%` (`#25D366`), `563` (`#808080`)
    2. Package Product: `850` | Down-right arrow (`#FF3300`), `6.50%` (`#FF3300`), `563` (`#808080`)
    3. Package View: `2450` | Up-right arrow (`#25D366`), `6.50%` (`#1877F2`), `563` (`#808080`)
    4. Add to Cart: `1500` | Up-right arrow (`#25D366`), `6.50%` (`#1877F2`), `563` (`#808080`)
    5. Package Order Num: `650` | Up-right arrow (`#25D366`), `6.50%` (`#25D366`), `563` (`#808080`)
    6. Package Order Value: `3510` | Up-right arrow (`#25D366`), `6.50%` (`#25D366`), `563` (`#808080`)
    7. Total Order Value: `5234` | Up-right arrow (`#25D366`), `6.50%` (`#1877F2`), `563` (`#808080`)
    8. Discount Amount: `516` | Down-right arrow (`#FF3300`), `6.50%` (`#FF3300`), `563` (`#808080`)
- **BR-ADM-097 (Search, Sort & 4-Tab Switcher Card):** `mt-[44px]`, max-width 1080px, `h-[155px]`, `rounded-[5px]`, `bg-white`, `border border-[#9CA3AF]`, `p-[10px]`:
  - Top Controls Row: 700x40px rounded-full search pill (`bg-[#F9FAFB] border border-[#9CA3AF] px-5`, placeholder `"Search By Keyword"`, right magnifying glass `#4D4D4D`), 250x40px sort dropdown pill (`bg-[#F9FAFB] border border-[#9CA3AF] px-5`, label `"Short By"`, downward chevron `#4D4D4D`).
  - Bottom 4-Tab Pill Track: `1060x65px`, `rounded-full bg-[#F9FAFB] px-[17px]`, 4 pill buttons (`200x45px`, `rounded-full text-[13px] font-semibold`): "All Package Summary" (active `bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white`), "Package Details", "High Performance", "Low Performance" (inactive `bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D]`). All 4 tabs share the identical 8-column table structure and summary footer.
- **BR-ADM-098 (8-Column Package Bundle Data Table):** `mt-[20px]`, max-width 1080px with `overflow-x-auto min-w-[1040px]`:
  - Header: 42px `#F9FAFB` bar with master checkbox, SN, Package ID, Package Name, Img, Type Performa, Discount Status, Action.
  - Row Cards: 70px cards (`bg-white border-2 border-[#E2E8F0] rounded-[5px] px-[20px] mt-[10px]`):
    - Col 1: Checkbox (`24x25.2px rounded-[4.5px] border-[#4D4D4D]`).
    - Col 2: SN Badge (`25x26.2px rounded-[5px] bg-[#F1F4F7] text-[13px] font-bold text-[#4D4D4D]`).
    - Col 3: Package ID code (`#CKT2026`) + bundle count pill (`30x20px rounded-[10px] bg-[#DBE5FF] text-[12px] font-bold text-[#0059FF]`).
    - Col 4: Package title stack + combo preview subtitle (`190px`).
    - Col 5: Thumbnail strip (`165px`) showing up to 3 thumbnails (`49x49px rounded-[4.5px] bg-[#F2F2F2] border border-[#4D4D4D]`); for >3 products, shows first 2 thumbnails + `+1`/`+2` overflow counter badge.
    - Col 6: Type Performa (`135px`) with discount type pill (`65x30px bg-[#DBE5FF] text-[#0059FF]`, "Flat" or "5.5%") + discount value (`175`).
    - Col 7: Discount Status & Pricing (`260px`) showing regular price (`text-[14px] font-bold text-[#FF3300]` + `৳`), package price (`text-[14px] font-bold text-[#4D4D4D]` + `৳`), and status pill (`100x30px`, Active `bg-[#E8FFEA] text-[#25D366]` vs Inactive `bg-[#FFEAE8] text-[#FF3300]`).
    - Col 8: Action trigger (`40x30px rounded-full bg-[#E8FFEA] text-[#25D366]`).
- **BR-ADM-099 (Package Inspection Modal & Bundle Breakdown):** Modal drawer displaying full package metadata, SKU list, individual item prices, discount scheme, and active/inactive toggle.
- **BR-ADM-100 (3-Tier Bottom Aggregated Summary Footer):** `mt-[32px]`, max-width 1080px, `h-[90px]`, `rounded-[5px] bg-[#F9FAFB] shadow-[0_0_1px_rgba(0,0,0,0.2)] px-[20px] py-[14px]`:
  - Top Labels (`px-[100px] text-[13px] font-semibold text-[#4D4D4D]`): "Total Package / Total Product", "Total Order", "Total Discount / Total Product Value".
  - Divider: full-width horizontal rule `my-[6px] border-t border-[#4D4D4D]`.
  - Value Boxes (`px-[116px]`): 5 crisp white boxes (`101x34px rounded-[5px] bg-white text-[18px] font-extrabold text-[#4D4D4D]`) displaying `12` / `26` (gap-[7px]), `22`, and `1214` / `32101` (gap-[11px]), dynamically recalculating on row checkbox selection.

### 4.21. Loyalty Program & Discounts Admin Panel (`/statistics/loyalty-program` & `/dashboard/loyalty-program`)
- **BR-ADM-101 (Gradient Hero Banner & 8 KPI Cards):** Max-width 1200px container, `rounded-[10px]`, `p-6`, `bg-gradient-to-r from-[#1877F2] via-[#5052FA] to-[#822DFF]` with centered title "Loyalty Program & Discounts", subtitle "Track and manage customer rewards." (`#CCFFFF`), and "Active Program" live status badge. 8 KPI cards in 2x4 grid:
  1. Loyal Customer: `240` | Up-right arrow (`#25D366`), `12.66%` (`#25D366`), Prev: `563`
  2. Registered Customer: `850` | Down-right arrow (`#FF3300`), `6.50%` (`#FF3300`), Prev: `563`
  3. Loyalty Order Num: `2,450` | Up-right arrow (`#1877F2`), `6.50%` (`#1877F2`), Prev: `563`
  4. Total Order Num: `15,000` | Up-right arrow (`#1877F2`), `6.50%` (`#1877F2`), Prev: `563`
  5. Loyal Discount: `৳ 650` | Up-right arrow (`#25D366`), `6.50%` (`#25D366`), Prev: `563`
  6. Loyal Order Value: `৳ 3,510` | Up-right arrow (`#25D366`), `6.50%` (`#25D366`), Prev: `563`
  7. Total Order Value: `৳ 5,234` | Up-right arrow (`#1877F2`), `6.50%` (`#1877F2`), Prev: `563`
  8. Trend (Overall): `516` | Down-right arrow (`#FF3300`), `6.50%` (`#FF3300`), Prev: `563`
- **BR-ADM-102 (Loyalty Tiers Distribution Card):** Warm yellow card (`#FFF8B1`, `rounded-[10px]`, `shadow-[0_1px_2px_rgba(0,0,0,0.15)]`, border `#FDE047`, `px-6 py-5 md:px-8`):
  - Header: Title "Loyalty Tiers Distribution" (`text-[#4D4D4D]`), subtitle, and "Edit Tier Rewards" in `#EC5B13` with 26x26px circular pencil button.
  - 5 Tier Columns:
    - Bronze: Pill `#FB923C`, `৳ 10,000 = 1%`, `Min Spend: ৳ 100/-`, `392 Customers`.
    - Silver: Pill `#94A3B8`, `৳ 50,000 = 2%`, `Min Spend: ৳ 200/-`, `192 Customers`.
    - Gold: Pill `#EAB308`, `৳ 1,00,000 = 3%`, `Min Spend: ৳ 300/-`, `92 Customers`.
    - Platinum: Pill `#6366F1`, `৳ 2,50,000 = 4%`, `Min Spend: ৳ 400/-`, `22 Customers`.
    - Diamond: Pill `#FE549E`, `৳ 5,00,000 = 5%`, `Min Spend: ৳ 500/-`, `7 Customers`.
- **BR-ADM-103 (Search, Sort & Tier Filter Sub-bar):** White container (`bg-white rounded-[8px] p-3 md:p-4 border border-[#E2E8F0]`):
  - Search input: 65% width with `Search` icon and placeholder for Customer Name, Phone, or SN.
  - Sort dropdown: 260px wide supporting `Highest Value (৳)`, `Most Orders`, `Highest Discount (৳)`, `Closest to Next Rank`, `Recently Upgraded`.
  - Full-width pill track on `#F9FAFB` surface with 6 filter pills (`All`, `Bronze`, `Silver`, `Gold`, `Platinum`, `Diamond`) showing dynamic real-time customer counts.
- **BR-ADM-104 (11-Column Customer Loyalty Table & Audit Drawer):** Clean tabular layout (`min-w-[1040px]`):
  - Columns: Master Checkbox, SN (#F1F4F7 badge), Customer (Avatar + Name), Contact Phone, Loyalty Tier (colored bold text), Discount % (#DBE5FF pill with #0059FF text), Total Orders, Discount Get (BDT in #25D366), Order Value (BDT in #1877F2), Status (Next tier name + percentage + colored progress bar track), and View Action.
  - Customer Detail Drawer: Slide-over drawer with avatar, tier badge, next rank target spend gap, 3 summary metrics, and order-by-order audit log showing eligible subtotal, excluded subtotal, and anti-stacking exclusion reasons (Flash sale, package bundle, promo coupons).
- **BR-ADM-105 (Summary Totals Footer, Pagination Bar & Rules Configuration Modal):**
  - Summary Totals: `#F9FAFB` card with top header, 1px divider, and 4 white value cards for Active Loyal Customers, Loyalty Orders Placed, Total Discount Granted (BDT), and Total Loyal Order Value (BDT).
  - Pagination Bar: `#E2EDF4` surface with Bulk Action dropdown, 10/20/50 page size selector, circular page buttons, `current / total` badge, and "Go To" direct page jump input.
  - 2-Tab Rules Modal: Tab 1 (Tier spend thresholds, discount %, min order spend, active toggle); Tab 2 (Anti-stacking exclusions: Flash Sale, Package Bundle, Promo Coupon, and promotional spend qualification toggle).

### 4.22. Financial & Expense Management Module (`/statistics/expanse-report` & `/dashboard/financial-expense`)
- **BR-ADM-106 (Hero Financial Overview Banner & 8 KPI Grid):** Full-width rounded card (`border-radius: 10px`, `p-6`) with linear gradient background (`#1877F2` to `#2B8CFF`), centered title "Financial & Expense Management", and subtitle "Overview of your store's financial health" in `#CCFFFF`. 8 KPI cards in 2 rows × 4 columns:
  - Row 1 (Solid `#FFFFFF` cards): Estimate Revenue (`245,500 BDT`, `+12.88%` ↗), Total Discount (`18,250 BDT`, `+4.50%` ↗), Net Revenue (`227,250 BDT`, `+13.50%` ↗), Total Expense (`165,800 BDT`, `8.50%` ↘).
  - Row 2 (Translucent white cards): Estimate Loss/Profit (`+61,450 BDT` in green `#25D366` when profitable, red `#FF3300` when loss), Loss/Profit Margin (`27.0%`), Share (`1,250`), Message/Call (`3,420`). Each card features directional arrow indicators, percentage change, and comparison volume `583`.
- **BR-ADM-107 (Filter, Search, Sort & Action Control Bar):** White card with `#9CA3AF` border and rounded-[5px]:
  - Top Row: 65% search input pill ("Search By Keyword"), 8-option sort dropdown (Date newest/oldest, Amount high/low, Category A-Z/Z-A, Payment status pending/paid), and solid `#1877F2` pill CTA ("+ Add Costing").
  - Bottom Row: `#F9FAFB` pill bar housing 3 view tabs (`All Report`, `This Month Expense`, `Summary`), 8 timeframe quick-filters (`Today`, `This Week`, `This Month`, `Last Month`, `This Quarter`, `This Year`, `Last Year`, `Custom Range`), and 3-way column grouping selector (`Day`, `Month`, `Year`).
- **BR-ADM-108 (Expense & Profit Ledger Matrix Table):** Section heading "Expense" (`#494949`, bold, 22px):
  - Sticky Left Column (410px, `#DBE5FF`): Lists 13 default Figma rows marked with red asterisk `*` for core tracked items (Total Revenue, Total Product Purchase, Total Courier Cost, Space Rent, Communication Messages Rent, Packaging Material, Felicitation Spend, Utility Bills, Digital Marketing, Device/Furniture/Stationary, Staff Salary, Promotion, Air/Ship Spend [Coming Soon]) plus user-created custom operational categories, bold Total Expense row, and bold Net Profit / Loss row (`#25D366` if profit, `#FF3300` if loss).
  - Dynamic Period Columns: `#1877F2` solid headers with `#FFFFFF` dividers, latest column `#F1F4F7` highlight, BDT amounts (`12,035 BDT`), and `#DBE5FF`/`#0059FF` "Pending" status pills for un-disbursed expenses.
- **BR-ADM-109 (Interactive Cell Drill-Down Drawer & CRUD Management):** Slide-over drawer on cell click listing all individual line-item expense entries for that category & period, allowing 1-click status toggle (`Pending` ↔ `Paid`), entry deletion, and quick inline line-item addition.
- **BR-ADM-110 ("+ Add Costing" Modal & Visual Summary Analytics):**
  - Add Costing Modal: Form allowing category selection or inline custom category creation, title, BDT amount, date picker, `Paid` vs `Pending` status toggle, and monthly recurring checkbox.
  - Summary View Tab: Comparative Revenue vs Expense vs Net Profit vertical bar chart, category expense percentage breakdown progress bars, and CSV export.

### 4.23. Order Insights & Status Overview Management (`/orders`)
- **BR-ADM-111 (Top Search & Date Preset Filter Command Bar):** Navy container (`bg-[#0C3B79] min-h-[60px] px-4 py-3`) with rounded-t-[10px]:
  - Search Pill: 445px wide pill (`h-[30px] rounded-full bg-[#F2F2F2]`) with search placeholder `Search anything` in `#0C3B79` and right-aligned Search icon. Dynamically highlights matching status cards across all lifecycle grids and filters order records inside inspection drawers.
  - Date Preset Pills: 4 pill buttons (`h-[30px] min-w-[100px] rounded-full border border-[#F1F4F7]/50 text-xs font-semibold`) for `Today`, `Yesterday`, `Last Week`, and `Last Month`. Active selection renders `bg-[#F1F4F7] text-[#0C3B79]`, automatically recalculating intraday velocity sparkline curves and volume totals.
  - Custom Date Button: 150px wide button (`rounded-[4px] bg-[#F1F4F7] text-[#0C3B79] text-xs font-bold`) opening a start/end date range popover with calendar pickers.
- **BR-ADM-112 (Order Hero KPI & Intraday Sparkline Analytics Banner):** Primary brand blue card (`bg-[#1877F2] rounded-[10px] min-h-[150px] p-2.5 lg:p-3`):
  - Left KPI Summary Panel: Circular icon badge (`35x35px rounded-full bg-[#F1F4F7]`) with cart icon, bold title `Order` with bottom border, stacked revenue volume (`12045 Tk` / BDT), growth percentage (`12.5%` with green `ArrowUp` icon in `#22B573`), and prominent solid green order counter badge (`75x35px bg-[#22B573] text-[#F2F2F2]` displaying `725` orders).
  - Right Trend Line Chart Panel: Cool gray inner card (`bg-[#F1F4F7] rounded-[5px] min-h-[130px]`) rendering a responsive SVG sparkline curve (`stroke="#0071BC"`, `strokeWidth={1.5}`) with Y-axis markers (`100`, `50`, `25`), X-axis time markers (`12 AM`, `6 AM`, `12 PM`, `6 PM`, `12 PM`), and interactive hover points surfacing order velocity and BDT revenue.
- **BR-ADM-113 (Core Order Lifecycle Matrix — 12 Status Cards):** 3 rows × 4 columns (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7`):
  - Card anatomy: `bg-white rounded-[10px] min-h-[100px] border-l-[3px] border-[#1877F2] shadow-[0_1px_2px_rgba(0,0,0,0.25)] px-4 py-3 cursor-pointer hover:shadow-md`.
  - Header: 20x20px icon box (`bg-[#E2E8F0] rounded-[3px] text-[#4D4D4D]`), 17px bold title (`text-[#4D4D4D]`), and diagonal trend arrow (`ArrowUpRight` for `#22B573` and `#F15A24`; `ArrowDownRight` for `#4D4D4D`).
  - Metrics: 100x40px rounded-full pill counter displaying order quantity, accompanied by right-aligned stacked sub-metrics (`8.5%` growth and `15478 Tk` revenue).
  - 12 Lifecycle Statuses: `New` (105, #4D4D4D), `Pending` (105, #F15A24), `Approved` (105, #22B573), `On Hold` (105, #22B573), `Processing` (135, #22B573), `Shipped` (135, #22B573), `Delivered` (105, #4D4D4D), `Partial` (105, #F15A24), `Cancel` (135, #22B573), `Returned` (135, #22B573), `Lost & Damage` (105, #4D4D4D), `Refund / Warranty` (105, #F15A24).
- **BR-ADM-114 (Financial Ledger & Courier Verification Utilities):** Row 4 layout:
  - Column 1 (`Transaction`): Metric card tracking payment transactions (135 count, 8.5%, 15478 Tk, #22B573).
  - Column 2 (`Spacer`): Alignment spacer maintaining grid parity with desktop 4-column layout.
  - Column 3 (`Track Order`): Centered action card with 22px `Truck` icon and 18px bold title, launching consignment tracking modal/drawer.
  - Column 4 (`Fraud Check`): Centered action card with 22px `ShieldAlert` icon and 18px bold title, launching phone number courier delivery ratio checker.
- **BR-ADM-115 (Payment Settlement Breakdown & Interactive Slide-over Drawer):**
  - Payment Breakdown (Row 5): 4 cards for `Full Paid` (135, #22B573), `Delivery Only` (105, #4D4D4D), `Partial` (105, #F15A24), `COD` (135, #22B573).
  - Interactive Slide-over Drawer: Multi-modal right-hand drawer providing:
    1. Filtered Order Inspection: Order IDs, customer names, phone numbers, delivery locations, ordered items summary, BDT amounts, payment badges, and status details.
    2. Consignment Tracking: Live courier tracking (Steadfast, Pathao, RedX) with milestone progress tracker (Picked Up, Sorting Hub, In Transit, Out for Delivery, Delivered).
    3. Fraud Prevention: Customer delivery success ratio calculator (e.g. 96.8% delivery rate), risk classification badge (`Low Risk` / `High Risk`), and complete courier delivery vs return history.

### 4.24. Order Details & Stacked Card Management (`/orders`)
- **BR-ADM-116 (Single Top Filter Toolbar):** Unified white toolbar (`bg-white border border-gray-300 rounded-md p-4 shadow-xs`):
  - Search Input: Max-width xl pill input (`h-10 rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm text-[#4D4D4D]`) with right-aligned search icon, filtering by customer name, phone number, order number, consignment ID, and product SKU/title.
  - Order Status Dropdown: Pill select with chevron icon covering `All Orders` (default), `Pending`, `Approved`, `On Hold`, `Processing`, `Shipped`, `Delivered`, `Partial`, `Cancel`, `Returned`, `Lost & Damage`, `Refund / Warranty`.
  - Payment Type Dropdown: Pill select covering `All Types` (default), `Full COD`, `Delivery`, `Partial`, `Pre-Paid`.
  - Sort By Dropdown: Pill select covering `Newest First`, `Oldest First`, `Highest Amount`, `Lowest Amount`.
  - Export Button: Pill button (`h-10 rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-5`) with download icon generating RFC 4180 CSV spreadsheet.
- **BR-ADM-117 (3-Band Order Card Architecture — Customer & Financial Header):** White card (`bg-white border-2 border-[#E2E8F0] rounded-[4px] p-4 shadow-xs space-y-3`):
  - Band A (Top Customer Header): 24x24px bulk select checkbox, shopping bag icon + bold order number (`O-235`), 1-click clipboard copy with visual feedback, 30px circular blue avatar + customer name (`Mainul Islam Tuhin`), 25px circular map-pin badge + delivery address (`Kapasgola, Gazipur`), 25px blue circular phone badge + clickable telephone link (`01652145226`), Messenger and WhatsApp quick contact circular badges, 25px clock icon + timestamp, and circular 3-dot action button.
  - Band B (Middle Financial & Tracking Strip): Highlighted `#E2E8F0` bar (`min-h-[39px] rounded-[5px] px-3 py-1.5`) featuring white Consignment ID pill (`C-ID: #210541123`) with copy action, delivery and fraud ratio cluster (`Fraud : 5 | 4 (80%) | 1 (20%) | 5 (75%) | 3`), discount summary (`Discount: 100৳`) and subtotal pill (`2300৳`), and 6 circular fulfillment badges (Coupon, Courier Truck, Express/Flash, Package Box, Warranty Verified, Assigned Staff).
- **BR-ADM-118 (Bottom Stacked Product Line Items & Calculation Pill):** Left column sequential item stack (`space-y-2 flex-1`):
  - Index Badge: 25x26px `#EEEEEE` rounded square showing item position (`1`, `2`, `3`).
  - Thumbnail: 69x69px rounded preview container (`bg-[#F2F2F2] border border-[#4D4D4D] overflow-hidden`) with product image or vector schematic placeholder.
  - Specs & Pricing Pill: Bold product title, variant specs (`Board color: Black, Cable with: ESP32`), SKU & category (`SKU: cphbbduino3, Category: Esp32`), and 300px rounded-full calculation pill bar (`250৳ X [Qty: 11] = 250৳ >`).
  - Multi-Product Stacking: Full visual support for single-item and multi-item stacked orders within one master card.
- **BR-ADM-119 (Order Actions, Grand Total & Status Pills):** Right column layout:
  - Order Status Pill: Dynamic color pill (`Approved` `#22B573`, `Processing` `#1877F2`, `Pending` amber, `Cancel` red, `Delivered` emerald).
  - Payment Status Pill: Dynamic border badge with icons (`Partial: 1000৳` in `#FF00FF` with card icon, `Paid: 2350৳` in `#22B573` with badge check, `Full COD` in `#4D4D4D` with banknote icon).
  - Grand Total Display: 20px bold total in Bangladeshi Taka (`2350৳`).
  - 4 Quick Action Buttons: 30x30px rounded buttons for View Order (`Eye`), Print Invoice (`Printer`), Share / Tracking Link (`Share2`), and Edit Order Status (`SquarePen`).
- **BR-ADM-120 (Bulk Actions Bar & Standardized Pagination):**
  - Bulk Selection Bar: Appears dynamically when order checkboxes are checked, showing selected count and quick batch actions (`Mark as Processing`, `Print Selected`).
  - Pagination Footer: Item range (`Showing 1–10 of 128 orders`), page size dropdown (`10`, `20`, `50`), active `#1877F2` numeric page buttons, and Previous/Next navigation.

### 4.25. Single Order Details & Financial Management (`/orders/[id]`)
- **BR-ADM-121 (Figma-Accurate Single Order Layout & Top Header Strip):**
  - Route `/orders/[id]` rendered inside `<AdminShell>` within a `1100px` max-width desktop container with asymmetric 2-column layout (~75% left main area, ~25% right sidebar).
  - `#E2E8F0` rounded 5px top header bar (80px height) featuring Order ID badge (`O-125`), Customer ID pill (`C-ID: #210541123`), 1-click clipboard copy with visual feedback, clock timestamp (`12:30 AM 12/03/2026 (23 Minutes)`), interactive Status Badge with dropdown (`#FF00FF` for Pending), "Edit Order" toggle button, Print Invoice, CSV Export, and Share/Track buttons.
- **BR-ADM-122 (Real-Time Quantity Adjustments & Catalog Product Addition):**
  - Order Items Table in white card (`rounded-[5px]`, `border border-[#E2E8F0]`) with serial number, thumbnail, product specs, unit price, quantity modifier (`-` / `+` and numeric input with minimum value 1), line subtotal, and removal confirmation in edit mode.
  - Real-time recalculation of line subtotal, product subtotal, grand total, and remaining balance whenever quantity is modified.
  - "Add Product" action launching searchable modal from available catalog items with automatic quantity incrementing if product is already present in the order.
- **BR-ADM-123 (Financial Statement & Partial Payment Tracking):**
  - Lower Left Card 1 in `#F1F4F7` container: Subtotal, Delivery Charge, Total Discount, Grand Total, and transaction history table (Method, Reference ID, Amount, Timestamp).
  - "+ Add Payment" button launching modal for recording installment/partial payments (bKash, Nagad, Bank, Cash, Card) with auto-remaining due indicator.
  - Dynamic payment badges: `Paid` pill (`#25D366` on `#E8FFEA`), `Remain` pill (`#FF3300` on `#FFEAE8`), and automatic `Refund / Credit Due: [Difference] Tk` notification when payments exceed grand total.
- **BR-ADM-124 (Granular Discount Transparency & Admin Discount Editor):**
  - Lower Left Card 2 in `#F1F4F7` container itemizing 7 distinct discount types:
    1. Coupon Discount (`#13` code)
    2. Free Delivery
    3. Flash Sale
    4. Package Discount
    5. Coin Discount
    6. Loyalty Customer Discount
    7. Admin Discount (editable inline with `-` / `+` numeric adjuster in Edit Mode)
  - Synchronized calculation: `Total Discount = Sum(all 7 discounts)` and `Grand Total = max(0, Subtotal + Delivery - Total Discount)`.
- **BR-ADM-125 (Right Sidebar Stacked Modules — Notes, Stepper & Delivery Map):**
  - Card 1 (Customer & Admin Notes): Displays customer's checkout instructions and admin internal operational notes with author, timestamp, and inline note submission form.
  - Card 2 (Order Timeline Stepper): 7-stage vertical stepper with connected vertical line and circular icon badges (`ShoppingBag`, `Check`, `RefreshCw`, `Truck`, `CheckCircle2`, `RotateCcw`, `FileCheck`), with active/completed stages rendered in `#1877F2` brand blue and pending stages in soft gray.
  - Card 3 (Delivery Location Map): Displays delivery address (`Kapasia, Gazipur`), recipient name and phone number, stylized topographical map canvas with animated pin marker, and "View on Google Map" external link button.

### 4.26. Transaction Management & Manual Verification (`/transactions`)
- **BR-ADM-126 (Top Transaction Summary Hero Banner & 8 KPI Cards Grid):**
  - 1080px rounded banner with gradient `linear-gradient(135deg, #1877F2 0%, #822DFF 100%)`, centered title and `#CCFFFF` subtitle, and 8 interactive KPI cards (Row 1: Pending Verification `2450` up 12.66%, Transaction Num `3650` down 6.50%, Collection Amount `3650` up 6.50%, Failed Transaction `2150` up 6.50%; Row 2: bkash `2450`, Nagad `3650`, Other `3650`, Bank `2150` with secondary count `563`). Clicking any KPI card filters the transaction list below by channel or verification status.
- **BR-ADM-127 (Search, Filter & Channel Tabs Panel):**
  - 1080px white container (`1px solid #9CA3AF`, `rounded-[5px]`) with 40px top control row: 660px search input supporting TrxID (`#CKT2026`), Order ID (`#3026`), customer phone, customer name, and receiving account; 250px sort dropdown with 5 options (`Newest First`, `Oldest First`, `Amount High to Low`, `Amount Low to High`, `Unverified First`); and 110px export button streaming CSV.
  - 65px bottom channel tab track containing 6 equal pill buttons: `All Order` (default active `#1877F2`), `bkash`, `Nagad`, `Other`, `Bank`, and `?` (Unmatched / Inquiry) with dynamic `+ Log Manual Payment` button trigger for orphan SMS receipts.
- **BR-ADM-128 (11-Column Transactions Data Table & Row Card Architecture):**
  - Table header (`#F9FAFB`, 40px, `1px solid #9CA3AF`) and 69px row cards with Checkbox (`24px × 25px`), SN badge (`25px × 26px`, `#EEEEEE`), 2-line timestamp, clickable Order ID link to `/orders/[id]`, Customer name and phone link, Transaction thumbnail (`39px × 39px` opening zoomable/rotatable lightbox) + bold TrxID with copy-to-clipboard and duplicate detection badge, Method pill (`#DBE5FF`/`#0059FF`), Amount in BDT (`৳`), Order Status pill (`Pending` `#FF00FF`, `On-Hold` `#ABABAB`, `Approved`/`Delivered` `#22B573`), 3-state Verify switch, and Action button.
- **BR-ADM-129 (3-State Manual Verification Switch & Order Financial Synchronization):**
  - 84x30px pill switch with 3 distinct states:
    1. `Unverified`: Centered `#E2E8F0` circle knob with inner shadow.
    2. `Verified`: Right-aligned `#25D366` circle knob with "Verified" label; confirms genuine payment, updates collections KPI, and automatically credits the linked order's paid balance.
    3. `False`: Left-aligned `#FF3300` circle knob with "False" label; flags fraudulent or non-existent TrxIDs without crediting the order. Confirmation prompt required when reversing an already verified transaction.
- **BR-ADM-130 (Transaction Verification & Audit Modal, Duplicate Protection & Bulk Actions):**
  - 2-panel Audit Modal: Left panel with zoomable/rotatable payment proof receipt canvas; right panel with Linked Order financial status card (Total, Paid, Due), Receiving Merchant Account, Editable TrxID with real-time duplicate warning alert, Sender phone, Verified Amount input, Admin internal audit note, and action triggers (`Mark as False`, `Cancel`, `Confirm & Verify Payment`).
  - Floating Bulk Action Bar: Appears on selecting >= 2 checkboxes with `Verify Selected`, `Mark False`, `Export Selected`.
  - Log Manual Payment Modal: Allows recording orphan SMS receipts without an existing order ID.

### 4.27. Product Catalog Management & Inventory Insights (`/products`)
- **BR-ADM-131 (Top Control Panel & Status KPI Matrix):**
  - Left/Main Panel: 1080px max-width container (`rounded-[5px]`, `border border-[#9CA3AF]`, `bg-white`, `p-[10px]`, `shadow-xs`) housing a 6-card status bar (`h-[80px]`, `rounded-[5px]`, `bg-[#F9FAFB]`, `p-[10px]`):
    1. `All Product`: 150x80px card (`652`), default active `#1877F2` with white text and `Package` icon.
    2. `Active`: 150x80px card (`558`), `#1877F2` icon and bold count.
    3. `In-Active`: 150x80px card (`45`), amber `AlertTriangle` icon and bold count.
    4. `Draft`: 150x80px card (`35`), neutral `FileEdit` icon and bold count.
    5. `Delete`: 150x80px card (`14`), red `#FF3300` `Ban` icon and bold count.
    6. `View Stock`: 150x80px card with `Boxes` icon, linking directly to `/statistics/stock` or filtering low-stock products.
  - Right Header Action Area: `+ Add Product` primary button (`h-[44px] px-5 rounded-[6px] bg-[#1877F2] text-white font-semibold flex items-center gap-2 shadow-sm`), aligned cleanly to the right edge of the 1340px grid.
- **BR-ADM-132 (Search, Category Filter, Sort & Export Toolbar):** Integrated inside the 1080px Left Panel directly below the KPI status bar:
  - Search Input: Pill input (`w-[515px] / flex-1`, `h-[40px]`, `rounded-full bg-[#F9FAFB] border border-[#9CA3AF] pl-4 pr-10 text-xs sm:text-sm text-[#4D4D4D]`), placeholder `"Search By Name, SKU, ID, Keyword..."`, right-aligned magnifying glass icon `#4D4D4D`, and clear button when query is present. Real-time substring filter across Product Title, SKU, Product ID, and Category.
  - Category Dropdown: 200px pill select (`h-[40px]`, `rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-xs sm:text-sm font-medium text-[#4D4D4D]`), populated with catalog categories (`All Categories`, `Arduino, ESP & Pi`, `Single Board Computers`, `Power Electronics`, `Motors & Actuators`, `Tools & Equipment`, `Sensors & Modules`, `Drone & RC`).
  - Sort Dropdown: 200px pill select (`h-[40px]`, `rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-xs sm:text-sm font-medium text-[#4D4D4D]`), defaulting to `Recently Added` (`createdAt DESC`), supporting `Oldest Added`, `Price: Low to High`, `Price: High to Low`, `Low Stock First`, and `Best Selling`.
  - Export Button: 100px pill button (`h-[40px]`, `rounded-full bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center gap-1.5 shadow-xs`), downloading RFC 4180 CSV spreadsheet of the active filtered dataset.
- **BR-ADM-133 (1340px 11-Column Table Header & Grid Alignment):** Full-width 1340px table header bar (`h-[42px]`, `bg-[#F9FAFB]`, `border border-[#9CA3AF]`, `rounded-[2px]`, `px-[9px]`):
  - 11-Column CSS Grid: `grid-cols-[48px_75px_95px_minmax(300px,1fr)_250px_80px_80px_100px_110px_80px_120px] gap-2 items-center text-[12px] font-bold text-[#4D4D4D]`.
  - Master Checkbox: 48px column with master select-all toggle supporting indeterminate partial selection state.
  - Headers: `P.ID` (75px), `Img` (95px), `Name (SKU + Category)` (300px+), `Price` (250px), `Stock` (80px), `T-Sold` (80px), `Status` (100px), `Marketing` (110px), `Trend` (80px), `Action` (120px).
- **BR-ADM-134 (2-Tier Product Row Card & 10 Engagement Audit Strip):** 1340px card (`bg-white border-2 border-[#E2E8F0] rounded-[4px] p-[9px] mb-3 space-y-2.5 transition-all hover:border-[#CBD5E1]`):
  - Top Engagement & Audit Strip (`h-[40px] bg-[#E2E8F0] rounded-[5px] px-[10px] flex items-center justify-between`):
    - Left: 30x30px white checkbox (`rounded-[3px] bg-white border border-[#9CA3AF]`).
    - Center: 10 Engagement Metrics (`gap-[18px] 2xl:gap-[26px] text-[12px] text-[#4D4D4D] font-medium`): `Eye` (Views e.g. 2,026), `ThumbsUp` (Likes e.g. 2,026), `Heart` (Wishlist in red `#FF3300`), `ShoppingCart` (Cart adds), `Package` (Orders in emerald `#10B981`), `MessageCircleQuestion` (Q&A in indigo `#6366F1`), `Star` (Rating & reviews e.g. 4.5/14 in amber `#F59E0B`), `Receipt` (Invoices in sky blue `#0EA5E9`), `Share2` (Social shares in purple `#8B5CF6`), `Phone` (WhatsApp & phone inquiries in green `#25D366`).
    - Right: Clock icon with relative & formatted timestamp (`12:30 AM 12/03/2026 (23 Minute)`), and 30x30px circular 3-dot dropdown menu with `View Details`, `Copy Product Link`, and `View Stock History`.
  - Main Product Data Row (`min-h-[92px]` matching 11-column grid):
    - Col 1: Empty spacer aligning with checkbox.
    - Col 2: P.ID in `#1877F2` (`#P2026`).
    - Col 3: 69x69px rounded thumbnail with gradient placeholder.
    - Col 4: 2-line clamped title, SKU (`SKU: cpbd arduino uno r3 italy with cable`), and Category breadcrumb (`Category: Arduino, ESP & Pi > Arduino`).
    - Col 5: Price Pill (`195x34px rounded-[17px] bg-[#E2E8F0]`) containing white inner pill (`125x30px`) with strikethrough regular price (৳3,000) and bold selling price (৳2,500 in `#1877F2`), plus margin delta (`+25` in `#25D366`), and 30x30px circular pencil button opening quick price edit modal.
    - Col 6: Stock count (highlighted in `#FF3300` if <= 10).
    - Col 7: Total sold units count (`125`).
    - Col 8: 75x30px toggle switch (`Active` on right in `#25D366` with green pill; `Inactive` on left in `#FF3300` with red pill) with optimistic state updating.
    - Col 9: 2-row Marketing badge grid (Row 1: Free Shipping `#DBE5FF` `#0059FF`, Flash Sale `#FFEAE8` `#FF3300`, Wholesale `#E8FFEA` `#25D366`; Row 2: Coupon `#F3E8FF` `#9333EA`, Featured `#FEF3C7` `#D97706`).
    - Col 10: Trend percentage with directional arrow (`+12.5%` green / `-4.2%` red).
    - Col 11: Action buttons: Delete (`Trash2` in `#FF3300`), Share (`Share2` copying link with toast), and Edit (`SquarePen` linking to `/products/edit/[id]`).
- **BR-ADM-135 (Quick Price Edit Modal, Floating Bulk Action Bar & Pagination):**
  - Quick Price Edit Popover: Key-reset form allowing instant updates to Regular Price (৳) and Selling Price (৳) with live discount percentage and estimated margin calculation.
  - Floating Bulk Action Bar: Appears dynamically when >= 1 product checkboxes are selected, showing selected count and batch operations (`Activate`, `Deactivate`, `Delete`, `Export Selected`, and `Deselect All`).
  - Standardized Pagination Footer: Rows per page selector (`10`, `20`, `50`), Previous/Next navigation, active `#1877F2` numeric page buttons, and smooth auto-scroll to table top on page change.

### 4.28. Admin Sidebar Compact Width, Single-Menu Accordion & Orders Pending View
- **BR-ADM-136 (Compact Admin Sidebar & Strict Single-Menu Accordion Architecture):**
  - Compact Sidebar Width: Width reduced from 320px to `240px` expanded and `70px` collapsed (`w-[240px]` vs `w-[70px]`), freeing up 80px of horizontal breathing room across data tables and KPI cards. `AdminShell` dynamic margin synchronized to `${isCollapsed ? "lg:ml-[70px]" : "lg:ml-[240px]"}`.
  - Tight Layout Metrics: Top header compacted to 70px with 40x40px logo box; Admin user profile section set to 56px with 36x36px avatar; Search section set to 54px with 36px input; Parent navigation groups set to 48px with 36x36px icon box, 10px label gap (`gap-2.5`), 13px font with text truncation; Sub-menu items set to 38px with 26x26px icon box and 12.5px font.
  - Strict Single-Menu Accordion: Strictly one parent navigation group can be expanded at any time (`openGroupId: string | null`). Clicking to expand a menu automatically collapses any open sibling menu. On route change, the matching parent menu automatically expands based on `pathname` via derived state without cascading renders or `setState` inside effects.
- **BR-ADM-137 (Order List to Single Order Details Card Click Navigation):**
  - Order Row Card Navigation: Clicking anywhere on an order row card on `/orders` or `/orders/pending` automatically navigates to `/orders/[id]` (`router.push('/orders/' + order.orderNumber)`).
  - Visual Affordance: Card root container styled with `cursor-pointer transition-all hover:border-[#1877F2]/60 hover:shadow-md`.
  - Event Propagation Isolation: All interactive child elements call `e.stopPropagation()` so clicking them does not trigger unwanted card navigation:
    - Checkbox selection toggle (`onToggleSelect`).
    - Order ID link (`Link` to `/orders/[id]`).
    - Clipboard copy buttons (Order ID and Consignment ID).
    - Phone link (`tel:`).
    - Quick contact links (Messenger and WhatsApp).
    - 3-dot dropdown / edit button.
    - Action buttons in Band C: `View Order`, `Print Invoice`, `Share / Tracking`, and `Edit Order`.
- **BR-ADM-138 (/orders/pending Route & Locked Status Order Architecture):**
  - Route Separation: Dedicated route at `admin/src/app/orders/pending/page.tsx` rendering `<AdminShell><OrderPageWrapper lockedStatus="Pending" /></AdminShell>`.
  - Zero Code Duplication: Fully reuses the shared `OrderPageWrapper` and `OrderManagementContent` architecture, table layout, bulk selection, search, and pagination.
  - Locked Status Filter: When rendered with `lockedStatus="Pending"`, the order list strictly locks the dataset to `status === "Pending"`.
  - Locked Filter Toolbar Indicator: `OrderFilterBar` dynamically replaces the selectable Order Status dropdown with a distinct amber badge (`h-10 rounded-full bg-amber-50 border border-amber-300 px-4 text-sm font-semibold text-amber-800 flex items-center gap-2 shadow-2xs`) displaying a `Lock` icon and `"Status: Pending"`.
  - Preserved Controls: Full text search across customer names, phone numbers, order numbers, and consignment IDs, payment type filter (`All Types`, `Full COD`, `Delivery`, `Partial`, `Pre-Paid`), 4 sorting strategies (`Newest First`, `Oldest First`, `Highest Amount`, `Lowest Amount`), and CSV export remain fully active.

### 4.29. Global Horizontal Overflow Elimination & Mobile Responsiveness
- **BR-ADM-139 (Global Horizontal Overflow Elimination & Viewport Constraints):**
  - Root Layout Enforcement: `html`, `body`, and outer layout containers enforce `overflow-x-hidden w-full max-w-[100vw]` in `app/layout.tsx` and `app/globals.css`.
  - Flex Item Containment: The main flex container column alongside the sidebar includes `min-w-0` (`flex-1 min-w-0 flex flex-col ...`), and `<main>` specifies `flex-1 min-w-0 overflow-x-hidden p-2 sm:p-4 lg:p-6 max-w-[1600px] w-full mx-auto`, preventing wide children or tables from forcing viewport expansion beyond `100vw`.
  - Fluid Outer Containers: Outer page and filter wrappers use fluid responsive constraints (`w-full max-w-[1340px] mx-auto`, `w-full max-w-[1080px] mx-auto`), eliminating rigid unconstrained pixel widths.
- **BR-ADM-140 (Mobile Drawer Sidebar & Responsive Top Header):**
  - Mobile Drawer Sidebar (< 1024px / lg): Static sidebar is hidden on small screens; renders as an off-canvas slide-over drawer (`fixed inset-y-0 left-0 z-50 w-[260px] max-w-[85vw]`) with backdrop blur overlay (`bg-black/50 backdrop-blur-xs`), triggered by the hamburger `Menu` button in the top header. Drawer automatically closes upon clicking any route link, the `X` button, or tapping the backdrop overlay. Fully renders labels, brand identity, profile details, and search input on mobile even if the desktop sidebar was collapsed.
  - Responsive Top Header: Compact padding (`px-3 sm:px-6`), mobile sidebar toggle on the left, horizontal swipe on all 3 tiers with `no-scrollbar`, and popovers/dropdowns constrained to `w-[calc(100vw-2rem)] max-w-xs sm:w-80` to prevent clipping or viewport bleed on 360px–768px screens.
- **BR-ADM-141 (Scoped Table Horizontal Scroll & Responsive Controls):**
  - Scoped Horizontal Scroll for Tables & Multi-Column Row Cards: Data tables and multi-column row cards (Product List, Order List, Stock Report, Ledger tables) are wrapped in dedicated bounded scroll containers (`w-full overflow-x-auto pb-2` with inner `min-w-[1080px]` or `min-w-[1340px]`), ensuring only the table/list scrolls horizontally on narrow viewports while header, filter controls, pagination, and outer layout remain locked cleanly to the screen width with zero page-level horizontal scrollbar.
  - Responsive Filter Controls: Filter bars and search inputs stack vertically or into responsive grids on mobile (`flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3`, with dropdowns and export buttons expanding to `w-full sm:w-auto`).
  - Responsive Pagination & Modals: Pagination bars wrap gracefully on small screens (`flex flex-wrap items-center justify-between gap-3`), with action buttons utilizing `w-full sm:w-auto justify-between sm:justify-end`. Floating bulk action bars utilize `w-[calc(100vw-2rem)] max-w-xl flex-wrap sm:flex-nowrap rounded-2xl sm:rounded-full`.

### 4.30. Complete Product Creation & Edition Form Architecture (/products/add)
- **BR-ADM-142 (Product Identity, Category Hierarchy & Brand Selection):**
  - Route & Layout: Dedicated product creation route at `admin/src/app/products/add/page.tsx` rendering `<AdminShell><AddProductForm mode="create" /></AdminShell>`. Built in a centered `max-w-[1080px] mx-auto py-6 px-4` canvas with top centered pill badge (`max-w-[500px] h-[50px] mx-auto bg-white border border-[#9CA3AF] rounded-full flex items-center justify-center font-semibold text-[#4D4D4D] text-lg sm:text-xl`). Reusable for product editing (`mode="edit"` with preloaded `initialData`).
  - Section 1 Container: Outer white card (`border-[#9CA3AF] rounded-[5px] p-5`) with inner section card (`bg-[#F1F4F7] rounded-[5px] p-5`).
  - Title & Meta Fields: English title (`h-[60px] bg-white border-[#9CA3AF] rounded-[5px]`, required), Bangla title (`h-[60px] bg-white border-[#9CA3AF] rounded-[5px]`, required) with `Translate` trigger and `24x24` vertical swap arrow icon button, Meta title (`h-[60px] bg-white/50 border-[#9CA3AF] rounded-[5px]`), Meta description (`h-[100px] bg-white/50 border-[#9CA3AF] rounded-[5px]`), and Short description (`h-[120px] bg-white border-[#9CA3AF] rounded-[5px]`).
  - Brand Selection: Horizontal control row with `No Brand` pill button (`w-[125px] h-[40px] rounded-full`, active: `bg-[#1877F2] text-[#F9FAFB]`), middle `Or` separator, and `Select Brand` dropdown (`w-[438px] max-w-full h-[40px] rounded-full bg-white border-[#9CA3AF]`). Selecting a brand automatically disables the `No Brand` toggle, and vice versa.
  - Multi-Level Category Tree: Two-column layout with left scrollable tree (`h-[420px] bg-white border-[#9CA3AF] rounded-[5px] p-3 overflow-y-auto`) featuring circular expand/collapse buttons (`19x19 bg-[#55749C] text-white` with `+`/`-`), square checkboxes (`19x19 rounded-[3px]` with `bg-[#00CF83]` and checkmark when selected), L-shaped tree connector lines, and category names. Right column (`Select Main`) displays the primary breadcrumb path, designation radio buttons for selected categories, and empty state prompts.
- **BR-ADM-143 (Product Image Slots, Media Center & Video Live Preview):**
  - Section 2 Container: Outer white card (`border-[#9CA3AF] rounded-[5px] p-5`).
  - 4 Image Upload Slots: Dashed dropzone (`bg-[#F1F4F7] border border-dashed border-[#9CA3AF] rounded-[5px] p-5`). Slot 1 is styled with a dashed `#4D4D4D` border and prominent `Thumbnail Img *` label, while Slots 2–4 have solid `#4D4D4D` borders (`100x100 bg-[#E2E8F0] rounded-[5px]`). Supports drag-and-drop / file browser upload, image preview, deletion, and alt text input (`h-[40px] bg-white border-[#9CA3AF] rounded-[5px]`).
  - Media Center Modal Integration: `Upload` (`h-[30px]` with folder-plus) and `Media Center` (`h-[30px]` with folder icon) buttons opening a full gallery modal (`MediaCenterModal.tsx`) with search, filter tabs, asset selection, and local file upload.
  - Video & Live Preview: Left column video input (`bg-[#F1F4F7] rounded-[5px] p-5`) with video dropzone (`w-[240px] h-[68px] bg-[#E2E8F0] border border-dashed border-[#4D4D4D] rounded-[5px]`), upload and media center buttons, YouTube URL input (`h-[50px] bg-white border-[#9CA3AF] rounded-[5px]` with YouTube icon), video title, and alternative text. Right column renders a live `<video>` player or responsive YouTube `<iframe>` embed when a source is provided, or a large play icon (`#0C3B79` stroke) in empty state.
- **BR-ADM-144 (Basic Price, Stock & Tiered Variant Pricing Matrix):**
  - Section 3 Container: Outer white card (`border-[#9CA3AF] rounded-[5px] p-5`).
  - Basic Price & Stock: Inner card (`bg-[#F1F4F7] rounded-[5px] p-5`) with Regular Price (৳), Special Price (৳), Stock Quantity, and Seller SKU inputs.
  - Quantity Price & Time (Tiered Matrix): Toggle switch (`w-[75px] h-[30px] rounded-full`, `#25D366` when active, `#55749C` when inactive). When ON, displays a variant matrix with `+` Add Variant Row square button (`24x24`), header pill badges (`bg-[#AFD8F0] text-[#4D4D4D] font-bold h-[25px]` for `Img`, `Variant`, `Min-Quantity`, `Discount Price`, `Date Range`).
  - Repeatable Variant Groups: Attribute label button (`24x24 bg-[#F1F4F7]`), variant thumbnail uploader (`59x59 bg-[#E5E5E5]`), variant value box (`60x60 bg-white border-[#9CA3AF]` editable e.g. `28`, `30`, `32`), and 3-tier wholesale quantity pricing rows. Tier 1 is highlighted in `#AFD8F0` (`Min-Quantity` input `w-[100px] h-[25px] bg-[#AFD8F0]` + `Discount Price` pill `w-[100px] h-[25px] rounded-full bg-[#AFD8F0]`), with Tier 2 and Tier 3 on white surfaces, paired with dual date range inputs (`Start Date: MM/DD/YYYY to MM/DD/YYYY`).
- **BR-ADM-145 (Attributes, Specifications, Warranty, View Controls & Bottom Actions):**
  - Section 4 (Attributes & Specs): Centered pill header `Product Attribute, Specification` (`max-w-[499px] h-[39px] rounded-full`). Product dimensions (`mm`, `cm`, `inch`, `m`) with Length, Width, Height inputs; Product weight (`gram`, `kg`, `lb`, `oz`) with Weight input; Specification bullet points in English and Bangla with `Translate` and swap action; Detailed description in English and Bangla with `Translate` and swap action.
  - Section 5 (Warranty): Header with `#25D366` toggle switch. Configures Warranty Type (`No Warranty`, `Brand Warranty`, `Seller Warranty`, `Replacement Warranty`), Warranty Duration (`7 Days` to `Lifetime`), and custom warranty policy textarea (`h-[100px] bg-[#F1F4F7] border-[#9CA3AF] rounded-[5px]`).
  - Section 6 (View Control): 5 operational toggle switches (`Show Like / Love Number` [default OFF], `Show Sold Unit` [default ON], `Show Total Product View` [default OFF], `Show Product Stock Quantity` [default OFF], `Show Product Model Number` [default OFF]).
  - Section 7 (Bottom Action Bar): Right-aligned row with `Save as Draft` (`w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] text-white font-bold`) and `Save and Publish` (`w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] text-white font-bold`). Enforces strict required field validation on publish while allowing partial draft saving. Includes an interactive JSON payload inspection modal.

### 4.31. Combo / Bundle Package Management (`/products/combos`, `/products/combos/new`, `/products/combos/[id]/edit`)
- **BR-ADM-146 (Navigation & Location):**
  - Dedicated sub-navigation item "Combo / Packages" housed under Admin Panel > Products (`href: "/products/combos"`).
  - Supported routes:
    - `/products/combos` (alias `/admin/products/combos`): Master Combo Package list view.
    - `/products/combos/new` (alias `/admin/products/combos/new`): Dedicated bundle package creation form.
    - `/products/combos/[id]/edit` (alias `/admin/products/combos/[id]/edit`): Dedicated bundle package edit form.
- **BR-ADM-147 (Bundle Pricing Formula - Strict Enforcement):**
  - **Regular Price Valuation Basis:** Individual products in the catalog may carry standalone discounts or promotional sale prices. When bundled into a combo/package, standalone product-level discounts MUST NOT apply. Every bundled item is valued strictly at its `regularPrice`.
  - **Combo Regular Total Formula:**
    $$\text{Combo Regular Total} = \sum_{i=1}^{n} (\text{Product}_i.\text{regularPrice} \times \text{quantity}_i)$$
  - **Bundle Discount:** Supports Fixed Amount (৳) or Percentage (%). Validated such that $0 \le \text{bundleDiscountAmount} \le \text{regularTotal}$.
  - **Final Combo Selling Price:**
    $$\text{Final Combo Price} = \max(0, \text{Combo Regular Total} - \text{Bundle Discount Amount})$$
  - **Worked Example:** Product 1 has `regularPrice: 100 ৳` (standalone discount of 80 ৳ is ignored), Product 2 has `regularPrice: 100 ৳`. Regular Total = $100 + 100 = 200 ৳$. If Bundle Discount = $30 ৳$, strikethrough regular price is $200 ৳$ and final selling price is $170 ৳$.
- **BR-ADM-148 (Combo Stock & Inventory Calculation):**
  - **Component Stock Limit:**
    $$\text{Available Combo Stock} = \min_{i=1..n} \left\lfloor \frac{\text{Product}_i.\text{stock}}{\text{quantity}_i} \right\rfloor$$
  - **Manual Stock Cap (Optional):** Admins can specify a manual stock cap override. The system evaluates:
    $$\text{Effective Stock} = \min(\text{manualStockCap}, \text{Available Combo Stock})$$
- **BR-ADM-149 (Master List View Layout & 2-Band Cards):**
  - **Top Header Bar:** 75px `#F9FAFB` bar with "All Combo Panel" title, total count badge, `+ Add New Combo` primary button, and `View Category` button opening category management modal.
  - **Search & Filter Bar:** 494px search pill, Category dropdown, Sort By dropdown (Newest, Oldest, Price High-to-Low, Price Low-to-High, Stock High-to-Low, Stock Low-to-High, Most Ordered), and 5 Status pills (`All`, `Active`, `In-Active`, `Draft`, `Deleted`).
  - **1340px Table Header Bar:** 42px `#F9FAFB` header (`C.ID` | `Name (SKU + Category)` | `Price/Stock` | `Img (Bundled Products)` | `Status`).
  - **2-Band Combo Cards:**
    - **Band 1 (Top Strip, 40px, `#E2E8F0`):** 30x30px white checkbox + 10 engagement metrics (Views, Likes, Wishlist, Cart Adds, Bookmarks, Comments, Ratings `4.5/14`, Invoices/Orders, Shares, Inquiries/Calls) + update timestamp.
    - **Band 2 (Main Card Grid):** Combo ID (`#C2126`), Title, Subtitle, SKU, Category badge; Price/Stock pill (`#E2E8F0`) with inner white badge showing strikethrough regular sum e.g. `200 ৳`, bold final price e.g. `170 ৳`, green stock badge e.g. `25 in stock`, and pencil quick-edit button; Bundled thumbnails strip showing up to 4 items (`69x69px`) with regular price (strikethrough if standalone discount exists), standalone price, and quantity badge (`×{qty}`), plus `+N More` overflow badge; `#25D366` / `#FF3300` status toggle switch; Edit and Delete action triggers.
  - **Bottom Pagination Bar:** 60px `#E2EDF4` bar with per-page dropdown, circular page buttons, ratio pill (`3 / 25`), total count (`Total : 130`), and Go To input.
- **BR-ADM-150 (Category Management & Quick Price/Stock Edit Modals):**
  - **Category Management Modal:** Allows creating, renaming, describing, and deleting combo taxonomies.
  - **Quick Edit Modal:** Allows fast adjustment of discount type, discount value, and manual stock cap directly from card list with live financial preview.
- **BR-ADM-151 (Figma-Accurate Admin Combo Builder - 1000px Centered Layout):**
  - **Centered Canvas Container:** `max-w-[1000px] mx-auto bg-white border border-gray-400 rounded-[5px] p-4 sm:p-6 space-y-6`.
  - **A. Header Pill:** Centered 600px pill (`max-w-[600px] mx-auto h-[50px] rounded-full bg-slate-200 border border-gray-400`) displaying "New Combo / Edit Combo" in bold `#4D4D4D`. When an existing combo is loaded, dynamically displays `"Editing: [Combo Name]"` and a `"Reset to New"` button.
  - **B. Top Configuration Card:** `bg-[#F9FAFB] rounded-[5px] border border-gray-200 p-4 sm:p-5 space-y-3`:
    - Full-width Combo Title Input (`h-[40px] rounded-[2px] border border-gray-400 px-3 text-sm bg-white`).
    - Centered separator `"or"`.
    - Row 1 (2-Column Grid): Left "Select any Combo" dropdown (showing title, status Draft/Published, item count, grand total; selecting one populates the entire form) + Right "Category:" dropdown filtering the catalog.
    - Row 2 (Discount Configuration): Centered underlined label "Discount", Left "Discount Type: Flat (৳) / Percentage (%)" rounded pill dropdown, Right "Amount:" numeric input.
  - **C. Primary Add Product Trigger:** Centered primary button (`max-w-[500px] h-[40px] rounded-[5px] bg-[#1877F2] text-white font-semibold`) with `+ Add Product` opening the Search Modal.
  - **D. Added Combo Products List:**
    - **Simple Product Row Card (~118px min-height):** 30x30 index box, product code `#P2026`, 75x30 include/exclude toggle pill (green `#25D366` right = active, red `#FF3300` left = inactive; dims card and excludes from calculations without deleting), 2-line title, secondary SKU, category breadcrumb, 70x70 thumbnail, 34px price & stock/quantity pill with inner white badge (strikethrough original unit price, effective unit price, `৳`, green stock count e.g. `25` + `-` / `+` stepper), and 30x30 action buttons (Eye quick preview, Trash remove).
    - **Variable Product Row Card (Multi-Variant Expandable):** Parent header row with 60x30 blue expand/collapse button, title/SKU/category, thumbnail, Eye + Trash. Indented variant sub-rows (`#P2026-A`, `#P2026-B`) with individual active/inactive toggles, attributes, thumbnail, price/stock pill, and stepper.
  - **E. Pricing Summary & Dual Submit Footer:**
    - Top & Bottom 3px Solid Divider Bars (`border-t-[3px] border-[#4D4D4D]`).
    - Right-Aligned Summary Table: Row 1 Total (strikethrough original + discounted subtotal); Row 2 Discount (Flat / Percentage negative deduction); Row 3 Grand Total Price (18px bold).
    - Bottom Action Buttons: Save as Draft (`250x50px rounded-full bg-[#1877F2]`) and Save and Publish (`250x50px rounded-full bg-[#1877F2]`).
  - **F. Modals:**
    - **Product Search & Multi-Select Modal:** 300ms debounced search, category filter, variable product selection, already-added badges, and multi-select.
    - **Product Quick Preview Modal:** Full details preview (gallery thumbnails, description, specs, variants table, stock).

### 4.32. Product Category 3-Tier Hierarchy & Creation Form (`/products/categories`, `/products/categories/new`, `/products/categories/[id]/edit`)
- **BR-ADM-152 (3-Tier Category Management & Wireframe Form):**
  - **A. Page Canvas & Layout:** Centered container (`max-w-[910px] mx-auto bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[4px] p-4 sm:p-6 space-y-6`).
  - **B. Header Bar & Badges:**
    - Top-Left Generated ID Pill: `inline-flex items-center h-[30px] px-4 rounded-full bg-white border border-[#9CA3AF] text-xs font-medium text-[#6B7280]` displaying auto-generated ID (e.g. `Generated ID: #CAT-003`).
    - Centered Primary Header Pill: `max-w-[366px] mx-auto h-[50px] rounded-full bg-[#1877F2] text-white font-bold text-lg flex items-center justify-center gap-2` displaying `+ Add New Category` or `Edit Category`.
    - Centered Subtitle: `Manage and Update All Category` in `text-sm text-[#9CA3AF]`.
  - **C. Section 1 Header & Global Status Toggles:**
    - Section Heading: `General Info` (`text-lg font-bold text-[#4D4D4D]`).
    - `Status:` Pill Switch (`w-[100px] h-[40px] rounded-full bg-white border border-[#9CA3AF] p-1`): Active (`30x30` circle in `#25D366` on right with `ON`/`Active` label) vs Inactive (`#FF3300` on left with `OFF`).
    - `FrontView:` Pill Switch (`w-[100px] h-[40px] rounded-full bg-white border border-[#9CA3AF] p-1`): Visible (`#25D366` on right with `Show`) vs Hidden (`#9CA3AF` on left with `Hide`).
  - **D. Card 1 — Hierarchy, Schema & SEO Metadata (`bg-white border border-[#1877F2] rounded-[10px] p-5 sm:p-6 space-y-5`):**
    - **Category Name \*:** Input `h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3.5 text-sm text-[#4D4D4D]`, red asterisk `#FF3300`, helper "Set the schema name, as seen on the site.", live editable slug preview.
    - **Category Type \*:** Dropdown `h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3.5 text-sm text-[#4D4D4D]`, orange asterisk `#F15A24`: Option 1 `Category` (Level 0), Option 2 `Sub Category` (Level 1), Option 3 `Sub-Sub Category` (Level 2). Helper: "Select hierarchy level (Category > Sub Category > Sub-Sub Category).".
    - **Dynamic Cascading Parent Selectors:**
      - Level 0 (Category): No parent selector, breadcrumb preview: `Hierarchy Path: [Category Name] (Root Level)`.
      - Level 1 (Sub Category): Searchable Parent Category \* dropdown, breadcrumb preview: `Hierarchy Path: [Parent Category] > [New Sub Category]`.
      - Level 2 (Sub-Sub Category): 2-tier cascading dropdown (Parent Root Category \* + Parent Sub Category \* filtered by selected Root), breadcrumb preview: `Hierarchy Path: [Root Category] > [Sub Category] > [New Sub-Sub Category]`.
      - Cycle Protection: In edit mode, prevents a category from selecting itself or any descendant as its parent.
    - **Meta Title:** Input `h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3.5 text-sm`, helper on left, character counter `0 / 60` on right.
    - **Meta Description:** Textarea `min-h-[80px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] p-3 text-sm`, helper on left, character counter `0 / 160` on right.
    - **Meta Keyword:** Interactive tag/chip input `min-h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] p-2`, pressing Enter or comma converts text to removable pill (`bg-slate-200 text-[#4D4D4D] text-xs px-2.5 py-1 rounded-full`).
  - **E. Section 2 Header & Card 2 — Media Assets (`bg-white border border-[#1877F2] rounded-[10px] p-5 sm:p-6 space-y-6`):**
    - Section Heading: `Media` (`text-lg font-bold text-[#4D4D4D]`).
    - 3 Media Rows: `Logo:` (200x200), `Banner:` (1200x300), `Cover Image:` (600x400).
    - Grid layout: `grid grid-cols-1 sm:grid-cols-[140px_60px_1fr] items-center gap-4`.
    - Preview Box: `50x50 rounded-[5px] bg-[#F2F2F2] border border-[#9CA3AF]`, clicking preview opens full-size lightbox modal.
    - Browse CTA: `w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-gray-200 text-xs font-medium text-[#4D4D4D] border border-gray-300`, hidden file input with instant FileReader base64 preview, and remove button.
  - **F. Footer Divider & Action Buttons:**
    - Full-width 2px solid `#1877F2` divider bar (`border-t-2 border-[#1877F2]`).
    - Primary Submit CTA: `w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-xl` (`Create` or `Update`).
    - Secondary Cancel Button: `w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-gray-300 text-[#4D4D4D] font-bold text-xl` (`Cancel`).
  - **G. Category Tree & List View (`/products/categories`):**
    - Expandable 3-tier hierarchy tree with direct and rolled-up product count telemetry.
    - Inline row `+` icon on Root pre-selects `level=1` and `parentId`.
    - Inline row `+` icon on Subcategory pre-selects `level=2`, `parentId`, and `rootCategoryId`.
    - Inline row `+` hidden on Sub-Subcategory (depth limit 3).
    - Integrity checks on deletion: blocks deleting categories with active children or attached catalog products.

### 4.33. Coupon Promotion Creation & Granular Control Engine (`/statistics/coupon`, `BR-ADM-153`)
- **BR-ADM-153 (Figma-Accurate "+ New Coupon" Modal & Evaluation Engine):**
  - **A. Entry Point on `/statistics/coupon`:**
    - Primary Action Button: `+ Add Coupon` (`#1877F2` background, white text, `+` icon, `h-[40px] px-5 rounded-full`) situated in the top control toolbar of `/statistics/coupon`.
    - Clicking `Add Coupon` opens the `+ New Coupon` modal with smooth backdrop blur.
  - **B. Form Canvas & Visual Architecture:**
    - Outer Modal Container: Background `#F9FAFB`, border `2px solid #E2E8F0`, `border-radius: 4px`, `max-w-[908px]`, padding `22px 41px` (responsive `p-5 sm:p-10`).
    - Standard Inputs: Height `50px`, background `#FFFFFF`, border `1px solid #9CA3AF`, `rounded-[5px]`, label color `#4D4D4D`, required asterisk `*` in `#FF3300`.
  - **C. Top Header Bar:**
    - Left Active Status Toggle: Pill track (`100px × 40px`, `rounded-full bg-white border border-[#9CA3AF] p-1`) with a `30px × 30px` circular knob (`#25D366` right = `Active` / `ON`, `#9CA3AF` left = `Inactive` / `OFF`). Defaults to `Active (true)`.
    - Center Primary Header Pill: `366px × 50px rounded-full bg-[#1877F2]` with bold white text `+ New Coupon`.
    - Subtitle directly below (`#777777`): `Create promotional discounts and special offers`.
  - **D. Section 1: General Info:**
    - Section Heading: Bold `#4D4D4D` title `General Info` above a `2px solid #4D4D4D` full-width divider.
    - 2-Column Grid:
      1. `Coupon Code *`: Text input (auto-uppercase, trimmed, spaces stripped, e.g. `SAVE20`).
      2. `Display Name *`: Text input (customer-facing title, e.g. `Eid Special 20% Off`).
      3. `Offer Type *`: Dropdown (`Percentage` vs `Fixed Amount`).
      4. `Discount Value *`: Numeric input (enforces `1–100%` if Percentage with `%` suffix; positive amount if Fixed Amount with `৳` suffix).
      5. `Start Date`: Date picker (`mm/dd/yyyy`).
      6. `End Date`: Date picker (`mm/dd/yyyy`, validated `>= Start Date`).
    - Thumbnail Upload Row: `74px × 74px` preview box (`bg-[#E2E8F0] border border-[#777777] rounded-[5px]`) with placeholder icon or uploaded image preview + remove trigger; paired with `142px × 40px` upload button (`bg-[#E2E8F0] text-[#4D4D4D]` with folder icon) triggering local image selection and instant FileReader data URL generation.
  - **E. Section 2: Use Case:**
    - Section Heading: Bold `#4D4D4D` title `Use Case` above a `2px solid #4D4D4D` full-width divider.
    - 2-Column Grid:
      1. `Minimum Spend`: Numeric input (minimum eligible item subtotal required).
      2. `Maximum Spend`: Numeric input (must be `>= Minimum Spend`).
      3. `Total Coupons`: Integer input with embedded right badge (`161px × 40px bg-[#9CA3AF] text-white text-xs font-semibold rounded-[5px]`): `Remaining: {totalCoupons || '∞'}` dynamically calculating available redemptions (`totalCoupons - usedCount`).
      4. `Per Customer Limit`: Integer input specifying maximum redemptions per authenticated customer account.
  - **F. Section 3: Product Control (Inclusion & Exclusion Rules):**
    - Section Heading: Bold `#4D4D4D` title `Product Control` above a thick `5px solid #9CA3AF` divider.
    - Sub-block A (Inclusion):
      1. `Products (Only):` Full-width async searchable multi-select input (`300ms` debounce querying catalog products by name, SKU, or ID) displaying selected items as removable chips (`bg-[#EBF3FE] text-[#1877F2] border border-[#AFD8F0]`).
      2. `or, Categories (Only):` Full-width hierarchical multi-select dropdown supporting parent and nested sub-categories.
    - Sub-block B (Exclusion):
      3. `Products (Exclude):` Full-width async searchable multi-select input for excluded products (`bg-red-50 text-red-600 border border-red-200` chips).
      4. `or, Categories:` Full-width hierarchical multi-select dropdown for excluded categories.
    - Absolute Exclusion Rule: Excluded products and categories take absolute precedence over inclusion rules. Overlapping IDs between included and excluded sets are rejected with validation alerts.
  - **G. Footer Action Buttons:**
    - `Create` CTA: `227px × 57px rounded-[10px] bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-xl` with loading spinner.
    - `Cancel` Button: `153px × 57px rounded-[10px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] font-bold text-xl`.
  - **H. Cart & Checkout Evaluation Logic:**
    - Checks `isActive`, validity timestamp window `[startDate, endDate]`, remaining total quota, customer redemption history against `perCustomerLimit`.
    - Filters cart items against exclusion lists first, then inclusion lists.
    - Computes `eligibleSubtotal` and verifies `minSpend` and `maxSpend` thresholds.
    - Computes discount: `(eligibleSubtotal * discountValue) / 100` (capped at `maxSpend` if set) or `Math.min(discountValue, eligibleSubtotal)`.

### 4.34. Flash Sale Campaign Creation & Dual / Stacked Discount Engine (BR-ADM-154)
- **A. Context & Route Placement:**
  - Route: `/statistics/flash-sale` and `/dashboard/flash-sale`.
  - Entry Trigger: Primary button `+ Create Flash Sale` (`#1877F2`, white text, `+` icon, `h-[42px] px-6 rounded-full font-bold text-sm shadow-sm hover:bg-[#166fe5]`) positioned in the filter bar action zone.
  - Clicking opens the `Create Flash Sale` modal.
- **B. Visual Layout & UI Architecture (Matching Figma Wireframe):**
  - Centered Modal Wrapper: `w-full max-w-[908px] bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[5px] p-[22px_18px] my-8 space-y-6 shadow-2xl relative`.
  - Top Close Trigger: Top-right `X` icon button (`rounded-full hover:bg-gray-200 transition-colors`).
- **C. Top Header Bar:**
  - Left Active Status Toggle: Pill track (`100px × 40px`, `rounded-full bg-white border border-[#9CA3AF] p-1`) with a `30px × 30px` circular knob (`#25D366` right = `Active` / `ON`, `#9CA3AF` left = `Inactive` / `OFF`). Defaults to `Active (true)`.
  - Center Primary Header Pill: `366px × 50px rounded-full bg-[#1877F2]` with bold white text `Create Flash Sale`.
  - Subtitle directly below (`#777777`): `Manage Flash Sale campaigns`.
- **D. Section 1: General Info Card:**
  - Card Container: White card (`#FFFFFF`, `1px solid #1877F2`, `rounded-[10px]`, `p-[22px_24px]`, shadow-sm).
  - 2-Column Grid:
    1. `Flash Sale Name *`: Text input (`h-[46px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm text-[#4D4D4D]`).
    2. `Discount Type *`: Dropdown (`Percentage (%)` vs `Fixed Amount (Tk)`).
    3. `Banner Text`: Text input (e.g. `Up to 40% Off Robotics Dev Kits`).
    4. `Banner Color`: Hex color input + 46x46px native color swatch picker (defaults to `#1877F2`).
    5. `Start Date & Time *`: Datetime-local picker (`ISO 8601`).
    6. `End Date & Time *`: Datetime-local picker (`ISO 8601`, validated strictly `> Start Date`).
- **E. Section 2: Banner / Add Product Divider:**
  - Bold `#1877F2` header `Banner * / Add Product` with product counter (`X Products in Campaign`) positioned above a full-width `2px solid #1877F2` horizontal divider.
- **F. Section 3: Repeatable Flash Item Cards:**
  - White card (`#FFFFFF`, `1px solid #1877F2`, `rounded-[10px]`, `p-5`, shadow-sm, `space-y-4`):
    1. Item Index & Target Type Switcher: Pill tabs switching between `Product` and `Category`.
    2. Target Selector:
       - If `Product`: Search input with 300ms debouncing querying `/api/admin/products/search`, displaying thumbnail, title, SKU, selling price, and stock. Selecting auto-fills `currentPrice` and `currentStock`.
       - If `Category`: Hierarchical category dropdown querying `/api/admin/categories`.
    3. Pricing & Stock Split Grid (4 inputs):
       - Read-only `Current Price (Tk)`: Shows selling price.
       - Read-only `Current Stock`: Shows catalog inventory.
       - Editable `Flash Price *`: Must be strictly lower than `Current Price` for products (`flashPrice < currentPrice`), displaying dynamic savings percentage/amount badge (e.g. `-25%`).
       - Editable `Flash Stock`: Maximum units allocated to flash sale.
    4. Per Customer Limit: Numeric input restricting maximum purchases per customer at the flash price.
    5. Item Remove Trigger: Trash icon button removing item when `items.length > 1`.
- **G. Section 4: Add New Product's & Action Footer:**
  - Add New Product's Button: Centered `299px × 56px rounded-full bg-white border border-[#1877F2] text-[#1877F2] font-bold text-base hover:bg-blue-50 transition-colors cursor-pointer`.
  - Bottom Divider: Full-width `2px solid #1877F2` divider.
  - Action Footer Buttons:
    - `Create` CTA: `227px × 57px rounded-full bg-[#1877F2] text-white font-bold text-lg hover:bg-[#166fe5] shadow-md transition-colors`.
    - `Cancel` Button: `153px × 57px rounded-full bg-[#E2E8F0] text-[#4D4D4D] font-bold text-lg hover:bg-slate-300 transition-colors`.
- **H. Dual / Stacked Discount Business Rules (CRITICAL):**
  - Products in the catalog maintain base MRP (`originalPrice`) and regular discount (`priceAfterRegularDiscount` / `currentPrice`).
  - Flash Sale applies a **Special Flash Discount** on top of the product's regular discount without erasing or overwriting the regular discount.
  - Stacked Pricing Formulas:
    $$\text{Regular Discount Amount} = \text{originalPrice} - \text{currentPrice}$$
    $$\text{Flash Discount Amount} = \text{currentPrice} - \text{flashPrice}$$
    $$\text{Total Savings} = \text{Regular Discount Amount} + \text{Flash Discount Amount} = \text{originalPrice} - \text{flashPrice}$$
    $$\text{Total Savings Percentage} = \frac{\text{Total Savings}}{\text{originalPrice}} \times 100$$
  - Transparency Guarantee: All storefront and cart interfaces display both discounts simultaneously (Base Price, Regular Discount, Special Flash Sale Discount, Final Flash Price, and Total Combined Savings).

### 4.35. Brand Management & Optional Product-Brand Association (BR-ADM-155)
- **A. Context & Route Placement:**
  - Route: `/products/brands` in Admin Panel.
  - Left Sidebar Navigation: Under the `Product` accordion group, a dedicated `Brand` sub-item (`href: "/products/brands"`, icon `award-star`) is integrated. Navigating to this path automatically keeps the `Product` accordion group open and highlights the Brand item.
- **B. Brand List View Architecture (`/products/brands`):**
  - **Top Filter & Status Card (`max-w-[1080px]`, `min-h-[155px]`, `border border-[#9CA3AF]`, `rounded-[5px]`, `p-[10px]`):**
    1. Row 1 Control Bar:
       - Search Input: `w-full sm:w-[515px] h-[45px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm text-[#4D4D4D]` with placeholder `Search By Name, Number, ID, Keyword`.
       - Category Select Dropdown: `w-full sm:w-[200px] h-[45px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3 text-sm text-[#4D4D4D]` with placeholder `Select Category`.
       - Sort Dropdown: `w-full sm:w-[200px] h-[45px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3 text-sm text-[#4D4D4D]` (Newest First, Oldest First, Name A-Z, Name Z-A, Total Products High-Low, Total Products Low-High).
       - Export Button: `w-full sm:w-[100px] h-[45px] rounded-[5px] bg-[#1877F2] text-white font-bold text-sm hover:bg-[#166FE5]` triggering RFC 4180 CSV export download.
    2. Row 2 Status Tab Bar & Action Zone:
       - Status Tab Pill Bar: `150px × 45px rounded-full` pills for `All Brand` (active `#1877F2` with white text), `Active` (`bg-white text-[#4D4D4D] border border-gray-300`), and `In-Active` (`bg-white text-[#4D4D4D] border border-gray-300`).
       - Primary Action Button: `+ Add New Brand` (`w-full sm:w-[350px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-base shadow-sm`) opening the creation modal.
  - **Brand Data Table (`1340px` max-width container, local horizontal scroll):**
    1. Table Header: Master checkbox, `SN`, `Logo`, `Brand Name`, `Total Product`, `Created`, `Status`, `Action`.
    2. Data Row Cards (`min-h-[99px] bg-white border border-[#AFD8F0] rounded-[5px] p-3`):
       - Selection Checkbox: `24.5px × 25.7px rounded-[4px] border-[#9CA3AF]`.
       - Serial Number (SN) Badge: `25px × 26.2px rounded-[4px] bg-[#E2E8F0] text-xs font-bold text-[#4D4D4D] flex items-center justify-center` calculating `(page - 1) * limit + index + 1`.
       - Logo Thumbnail: `69px × 69px rounded-[5px] bg-[#F9FAFB] border border-[#E2E8F0] object-contain p-1`.
       - Brand Name & Identity: Bold brand title with subtitle showing Brand ID badge (e.g. `#BRD-001`).
       - Total Products Counter: Numerical badge displaying linked catalog product count.
       - Created Timestamp: Formatted date and relative duration (e.g. `Oct 24, 2023 • 7 Month`).
       - Status Toggle Switch: `74.5px × 29.5px` pill switch (`#25D366` right for Active `true`, `#FF3300` left for Inactive `false`) with instant API persistence.
       - Action Buttons: 3 circular buttons (`Delete` trash icon in red hover, `View` eye icon opening read-only inspector, `Edit` pencil icon opening form modal in edit mode).
  - **Pagination Controls:**
    - Range display: `Showing {start}–{end} of {total} brands`.
    - Page Size Dropdown: `10`, `20`, `50` per page.
    - Navigation: Previous / Next controls and numbered pill buttons with active `#1877F2` styling.
- **C. Add / Edit Brand Form Architecture (Matching Figma Wireframe):**
  - **Centered Form Wrapper:** `w-full max-w-[908px] mx-auto bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[5px] p-[18px] space-y-6 shadow-2xl relative`.
  - **Top Header Bar:**
    1. Top-Left Generated ID Pill: `149.5px × 29.5px rounded-full bg-white border border-[#9CA3AF] text-xs font-medium text-[#6B7280] flex items-center justify-center` (e.g. `Generated ID: #BRD-007`).
    2. Center Primary Header Pill: `366px × 50px rounded-full bg-[#1877F2] text-white font-bold text-lg flex items-center justify-center` (`+ Add New Brand` or `Edit Brand`).
    3. Center Subtitle: `#777777 text-sm font-medium` (`Manage and Update Brand`).
    4. Top Toggles:
       - `Status:` `99px × 39px` pill switch (`#25D366` Active ON right vs `#FF3300` Inactive OFF left).
       - `Front View:` `99px × 39px` pill switch (`#25D366` Visible right vs `#9CA3AF` Hidden left).
  - **Section 1: General Info Card:**
    - White card (`#FFFFFF`, `1px solid #1877F2`, `rounded-[10px]`, `p-[24px]`, `space-y-4`).
    - Inputs:
      1. `Brand Name *`: Text input (`h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm`).
      2. `Meta Title`: Text input (`h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm`).
      3. `Meta Description`: Textarea (`h-[80px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] p-4 text-sm resize-none`).
      4. `Keyword`: Text input (`h-[50px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 text-sm`).
  - **Section 2: Media Card:**
    - White card (`#FFFFFF`, `1px solid #1877F2`, `rounded-[10px]`, `p-[24px]`, `space-y-4`).
    - 3 Dedicated Upload Rows:
      1. `Logo:` (Recommended 200x200px)
      2. `Banner:` (Recommended 1200x300px)
      3. `Cover Image:` (Recommended 600x400px)
    - Each row features a `49px × 49px` thumbnail preview box with hover delete/remove icon and a `100px × 30px` `Browse` button with instant FileReader data URL preview.
  - **Footer Action Buttons:**
    - Full-width `2px solid #1877F2` divider.
    - `Create` / `Update` CTA: `227px × 57px rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-lg shadow-md` with loading spinner.
    - `Cancel` Button: `153px × 57px rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] font-bold text-lg`.
- **D. Product Integration (Optional Brand per Product):**
  - In adherence to e-commerce catalog requirements, assigning a brand to a product is strictly **optional (`nullable`)**.
  - `ProductFormData` interface includes `brandId?: string | null` and `brand?: string`.
  - In `ProductBasicInfoSection.tsx`:
    - The red asterisk `*` has been removed from the Brand field label.
    - The dropdown dynamically loads active brands from `/api/admin/brands?status=active`.
    - Offers an explicit `"No Brand / None"` option (`brandId: null`) as well as existing active brands.
  - In `AddProductForm.tsx`:
    - Validation passes freely when `brandId` is `null` or unselected.

---

### 4.36. Product Category Management (1094px x 866px Two-Column Workspace: Tree Sidebar + Top Action Bar + Form Workspace + Safe Deletion Modal) (`/products/categories`, `BR-ADM-156`)

- **A. Workspace Architecture & Layout (Matching Figma Wireframe):**
  - **Canvas & Responsiveness:** Responsive two-column workspace container (`w-full max-w-[1200px] flex flex-col lg:flex-row gap-5 items-start p-4 sm:p-6 bg-slate-50 min-h-screen`) collapsing cleanly on screens `< 1024px` to stacked vertical panels.
  - **Route Handlers / Navigation:** Accessible directly via sidebar menu `Product > Category` (`/products/categories`), creation trigger (`/products/categories/new`), and individual edit routes (`/products/categories/[id]/edit`).

- **B. Left Column — Hierarchical Category List / Tree Sidebar (375px Fixed Width on Desktop):**
  - **Container:** `w-full lg:w-[375px] shrink-0 bg-white min-h-[858px] rounded-[4px] shadow-[0_1px_4px_rgba(0,0,0,0.25)] border border-gray-200 flex flex-col`.
  - **Header & Search:**
    - Title (`Categories`) with dynamic badge showing total loaded categories.
    - Quick `Expand All` / `Collapse All` action icon triggers.
    - Instant search input with auto-expansion of matching nodes' ancestors.
    - Three-pill status filter: `All`, `Active`, `Inactive`.
  - **Tree Hierarchy & Drag-and-Drop Sibling Reordering:**
    - Indentation by hierarchy tier: Root level 0 (`pl-2`), Subcategory level 1 (`pl-7`), Sub-Subcategory level 2 (`pl-12`).
    - GripVertical drag handle for intuitive sibling reordering with drop indicator lines.
    - Expand / Collapse chevron toggles with children count badges.
    - `32 × 32px` thumbnail preview box with fallback folder/image icon.
    - Category name, status dot (`#25D366` Active vs `#9CA3AF` Inactive), and direct product count badge pill.
    - Hover quick action buttons: `+` (pre-selects parent to add child), `Edit` (loads into form workspace), `Delete` (opens safe deletion modal).
  - **State Persistence:**
    - Remembers expanded/collapsed tree node state across sessions using `sessionStorage`.

- **C. Right Column — Action Header & Dynamic Category Form Workspace:**
  - **Top Action Header Bar:**
    - `h-[100px] rounded-[4px] bg-white border border-[#9CA3AF] px-6 flex items-center justify-between shadow-sm`.
    - Primary CTA Pill Button: `250px × 50px rounded-full bg-[#1877F2] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#166FE5] shadow-md` (`+ Add New Category`).
    - Dynamic Right-Side Indicator Badge: Displays current workspace mode (`Creating New Category`, `Editing: [Name]`, or `Adding Subcategory under: [Parent]`).
  - **Form Panel Workspace (`CategoryFormPanel.tsx`):**
    - `bg-white rounded-[4px] border border-gray-200 p-6 space-y-6 shadow-sm min-h-[740px]`.
    - Interactive Breadcrumb Trail: Visual representation of active parent path (e.g. `Root > Robotics > Microcontrollers`).
    - `Category Name *`: Text input with automatic slug generation (`slugify`) and manual lock/unlock toggle switch.
    - `Category Type & Parent Selection`: Dropdown selector enforcing 3-tier hierarchy limit (Root Category Level 0, Subcategory Level 1, Sub-Subcategory Level 2) with cycle prevention against parenting to itself or its descendants.
    - `Sort Order & Toggles Row`: Numeric sort order input, Active Status toggle (`#25D366` ON vs `#FF3300` OFF), and Featured Category toggle.
    - `Meta SEO Metadata Card`: Meta Title (with `0/60` counter), Meta Description (with `0/160` counter), and Meta Keywords.
    - `Media Upload Area`: `120 × 120px` image preview box supporting drag-and-drop, FileReader instant data URL preview, and remove/replace controls.
    - `Action Buttons`: Primary Submit button (`Save Category` / `Update Category` with loading state), `Cancel` button, and context-aware `Delete Category` button in edit mode.

- **D. Safe Category Deletion Modal (`CategorySafeDeleteModal.tsx`):**
  - Triggered on category deletion when children or products are tagged to the category.
  - Displays exact count of affected subcategories and products.
  - Reassignment Dropdown: Allows selecting a safe target category to migrate child subcategories and catalog products before deletion.
  - Conflict Prevention: Backend rejects deletion with HTTP 409 Conflict if children or products exist and no reassignment target is designated.

- **E. App Router API Handlers & In-Memory Service:**
  - `GET /api/admin/categories`: Flat category list with parent and level filters.
  - `GET /api/admin/categories/tree`: Full hierarchical tree with direct and rolled-up product count telemetry.
  - `PATCH /api/admin/categories/reorder`: Batch updates sortOrder and parentId for sibling movements.
  - `GET /api/admin/categories/next-id`: Returns next sequential code `#CAT-xxx`.
  - `GET /api/admin/categories/:id`: Detail with ordered ancestors array.
  - `PATCH /api/admin/categories/:id`: Updates category attributes, detecting cycle dependencies and recalculating materialized paths.
  - `DELETE /api/admin/categories/:id`: Safe deletion with dependency migration (`reassignToCategoryId`).

### 4.37. Reminder & Note Hub (`/reminders`, `BR-ADM-157`)

- **Sidebar Navigation Integration:**
  - Added a dedicated **`Reminder & Note`** accordion group (`id: "reminder-note"`) in the left sidebar (`src/config/navigation.ts`).
  - Contains 4 sub-menus sharing the `/reminders` workspace via query parameter routing:
    - **Reminder** → `/reminders`
    - **Note** → `/reminders?tab=note`
    - **Customer Feedback** → `/reminders?tab=feedback`
    - **Notification** → `/reminders?tab=notification`
  - Visiting any `/reminders` route auto-expands **Reminder & Note** and collapses unrelated menus (e.g., Statistics).
  - The TopBar **RemindersPopover** includes a **View All** link pointing directly to `/reminders`.

- **Shared Top Filter & Tab Bar Card:**
  - Rounded search bar (`Search By Number, Name, ID, Keyword`), **Sort By** selector (`Newest`, `Oldest`, `Active First`), and **Export** CSV trigger button.
  - Primary 4-pill tab strip (`Reminder`, `Note`, `Customer Feedback`, `Notification`) inside a `#F9FAFB` inner bar; active tab uses `#1877F2` with white text.
  - Switching tabs updates the visible workspace and exports tab-specific CSV columns.

- **4.37.1. Reminder Tab (`/reminders`):**
  - Header strip: `Checkbox | SN | Created | Content | Time | Status | Action`.
  - Row cards (`min-h-[100px]`, white bg, `#E2E8F0` border, `rounded-[5px]`):
    - Multi-select row checkbox with select-all support.
    - Sequential `SN` pill badge (`#EEEEEE`).
    - Created time & date (`createdTime`, `createdDate`).
    - Title + description snippet separated by a vertical divider strip.
    - Scheduled reminder date & time (`scheduleDate`, `scheduleTime`).
    - Active/Inactive toggle switch pill (`#25D366` when active, `#9CA3AF` when inactive).
    - Inline actions: **Delete**, **Edit**, and **More options**.

- **4.37.2. Note Tab (`/reminders?tab=note`):**
  - Header strip: `Type | Created | Content | Updated | Action`.
  - Row cards (`min-h-[159px]`, white bg, `#E2E8F0` border, `rounded-[5px]`):
    - Centered `Type` label (`Important`, `General`, `Reminder`).
    - Metadata row (`Created` left, `Updated` right) positioned above an inner `#F1F4F7` content box.
    - Inner `#F1F4F7` card displays note title, numbered lines (first 4 shown by default), and an expandable **View Full** / **Show Less** pill button.
    - Three vertically stacked white `30×30` action buttons: **More**, **Edit**, **Delete**.
  - CSV export columns: `ID`, `Type`, `Created`, `Updated`, `Title`, `Content`.

- **4.37.3. Customer Feedback Tab (`/reminders?tab=feedback`):**
  - Expands the top filter card with a secondary 4-pill status filter row:
    - **All**, **Unread** (default active `#1877F2`), **Read**, **Solved/Action**, each displaying a live count badge.
  - Header strip: `Created | Content | Contact | Action`.
  - Row cards (`min-h-[119px]`, white bg, `#E2E8F0` border, `rounded-[5px]`):
    - **Created:** time, date, and color-coded status badge (`Unread` blue, `Read` slate, `Solved/Action` emerald).
    - **Content:** bold customer name, 2-line preview (`line-clamp-2`), and expandable **View Full** / **Show Less** link.
    - **Contact:** clickable `tel:` phone number and `mailto:` email address with icons.
    - **Action:** **Mark Read / Mark Unread** toggle, **Mark Solved/Action**, and **Delete** buttons (`30×30`).
  - CSV export columns: `ID`, `Customer Name`, `Created Date`, `Created Time`, `Phone`, `Email`, `Status`, `Message`.

- **4.37.4. Notification Tab (`/reminders?tab=notification`):**
  - Currently renders via the shared tab list view pending its dedicated Figma specification.

- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 9):**
  - Reminders: `GET/POST /api/admin/reminders`, `PATCH/DELETE /api/admin/reminders/:id`, `PATCH /api/admin/reminders/:id/status`, `GET /api/admin/reminders/export`.
  - Notes: `GET/POST /api/admin/notes`, `PATCH/DELETE /api/admin/notes/:id`, `GET /api/admin/notes/export`.
  - Customer Feedback: `GET /api/admin/customer-feedback`, `PATCH /api/admin/customer-feedback/:id/status`, `DELETE /api/admin/customer-feedback/:id`, `GET /api/admin/customer-feedback/export`.
  - Notifications: `GET /api/admin/notifications`, `PATCH /api/admin/notifications/:id/read`, `PATCH /api/admin/notifications/read-all`, `DELETE /api/admin/notifications/:id`, `GET /api/admin/notifications/export`.

### 4.38. Banner & News Sidebar Menu (`/home-hero`, `/banner-news/hot-news`, `BR-ADM-158`)

- Added a dedicated top-level **`Banner & News`** accordion menu (`id: "banner-news"`) in the left sidebar (`src/config/navigation.ts`).
- Moved **`Home Banner & Videos`** (`/home-hero`) out of the **Settings** menu into **Banner & News**.
- Added **`Topbar Hot News`** (`/banner-news/hot-news`) submenu for full CRUD management of the storefront topbar marquee (`animate-topbar-marquee` in `ckt-frontend/components/layout/topbar-hot-news.tsx`):
  - **Live Storefront Preview:** `#0C3B79` preview strip rendering active announcements separated by `•`, with an **EN / BN** language toggle.
  - **Create / Edit Modal:** Required English headline (`text`), optional Bengali translation (`textBn`), optional validated link URL (`href` starting with `/`, `http://`, or `https://`), and immediate active toggle (`isActive`).
  - **Ordering & Filtering:** Up/Down buttons to reorder `sortOrder`, search across EN/BN text and links, status filter pills (`All`, `Active`, `Inactive`) with live counts.
  - **Toggle, Delete & Export:** Inline active/inactive switch (`#25D366` / `#9CA3AF`), delete button, and CSV export (`topbar-hot-news.csv`).
- Visiting `/home-hero` or `/banner-news/*` automatically expands **Banner & News** (and no longer opens **Settings**).
- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 10):**
  - Admin: `GET/POST /api/admin/hot-news`, `PATCH/DELETE /api/admin/hot-news/:id`, `PATCH /api/admin/hot-news/:id/status`, `PATCH /api/admin/hot-news/reorder`, `GET /api/admin/hot-news/export`.
  - Public: `GET /api/public/hot-news`.

### 4.39. Admin & User Control (`/admin-users`, `BR-ADM-159`)

- Added a dedicated top-level **`Admin & User`** accordion menu (`id: "admin-user"`) in the left sidebar (`src/config/navigation.ts`) with four submenus:
  - **`Admin / Moderator`** (`/admin-users`)
  - **`Add Admin / Moderator`** (`/admin-users/new`, supports edit via `/admin-users/new?edit=<id>`)
  - **`Permission`** (`/admin-users/permissions`)
  - **`Customers`** (`/admin-users/customers`)
- Visiting `/admin-users` or `/admin-users/*` automatically expands **Admin & User** in the left sidebar (`getActiveGroupFromPath()` in `Sidebar.tsx`).
- **Top Action Bar (`User Control`):**
  - Displays the `User Control` title (`#1877F2`), **`+ Add New/Edit User`** link (navigates to `/admin-users/new`), and **`Security Setting`** button.
- **Add / Edit Admin / Moderator Page (`/admin-users/new`):**
  - Professional two-tab workspace (**`Account`** | **`Permission`**) wrapped in `<AdminShell>` with top **`Front View`** and **`Active / Inactive`** switches:
    - **Account Tab:** Live profile summary strip (avatar initials + role badge), **Personal Information** (`First Name *`, `Last Name *`, `Email *`, `Address *` supporting English/Bengali, `Phone *`, `Alt. Phone`), **Role Assignment** cards (`Super Admin`, `Admin`, `Moderator` with automatic permission presets), and **Password & Credentials** (show/hide toggle, 4-level strength meter, confirm password match check, require password change on first login).
    - **Permission Tab (`Set Permissions`):** Role preset buttons + `Clear All` and a module-by-module CRUD matrix (`View`, `Create`, `Edit`, `Delete`, plus row `All` toggle) across all 11 admin modules.
    - **Footer Actions:** `Reset Form`, `Cancel` (returns to `/admin-users`), and `Create User` / `Save Changes` with inline validation.
- **Account Directory Table (`Name (Mail + Mobile + Location) | Status | Remark | Action`):**
  - User row cards (`min-h-[148px]`, white surface, `border-2 border-[#E2E8F0]`, `rounded-[4px]`) showing:
    - Avatar circle with `#28A8E7` ring and initials fallback.
    - Full name, email, mobile number with Messenger & WhatsApp quick icons, and location (supports Bengali addresses).
    - Status pill button (`Active` outlined `#007AFF`, `Inactive` muted slate, `Suspended` red) with click-to-cycle status preview and last-active timestamp.
    - Solid role badge (`Super Admin` `#822DFF`, `Admin` `#FF00FF`, `Moderator` `#1877F2`) paired with an edit pencil trigger to open the quick role switcher modal.
    - Row action icons: **View** (`Eye` profile modal), **Force Logout** (`LogOut` session revoke preview), and **More / Edit** (`MoreVertical`).
- **Modals (Local Preview State):**
  - **Add / Edit User Modal:** Form for `name`, `email`, `phone`, `location`, `role`, and `status`.
  - **Quick Role Switcher Modal:** One-click switching between `Super Admin`, `Admin`, and `Moderator`.
  - **User Profile Modal:** Read-only summary of account details and last active timestamp.
  - **Admin Security Settings Modal:** Controls for **Require 2FA for Admin / Super Admin**, **Idle Session Timeout (minutes)** (min `5`), and **Max Failed Login Attempts** (`3–10`).
- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 11):**
  - Users: `GET/POST /api/admin/users`, `PATCH/DELETE /api/admin/users/:id`, `PATCH /api/admin/users/:id/status`, `PATCH /api/admin/users/:id/role`, `POST /api/admin/users/:id/revoke-session`.
  - Security Settings: `GET/PATCH /api/admin/security-settings`.
  - Roles & RBAC: `GET/POST /api/admin/roles`, `PATCH /api/admin/roles/:id/permissions`, `GET/PATCH/DELETE /api/admin/users/:id/permissions`.
  - Customers: `GET /api/admin/customers`, `GET /api/admin/customers/:id`, `PATCH /api/admin/customers/:id/remark`, `GET /api/admin/customers/export`.
- **Permission Control Page (`/admin-users/permissions`):**
  - Wrapped in `<AdminShell>` with **`By Role`** (RBAC templates: `Super Admin` locked full access, `Admin`, `Moderator`, plus **`+ New Role`** custom role creator) and **`By User`** (per-user custom overrides with `Reset to Role` default).
  - Grouped collapsible permission matrix across Core & Analytics, Orders & Fulfillment, Catalog & Inventory, Engagement & Content, and Finance & Administration with **`View`**, **`Create`**, **`Edit`**, **`Delete`**, **`Export`**, row **`All`**, and group **`Enable Group`** controls.
  - Includes module search, access filters (`All`, `Full`, `Partial`, `No Access`), quick actions (`Grant All`, `View Only`, `Revoke All`), and unsaved-changes indicator.
- **Customers Directory Page (`/admin-users/customers`):**
  - Wrapped in `<AdminShell>` with a top filter card (`max-w-[1082px]`): search input (`Search By Number, Name, ID, Keyword`), `Sort By` selector (`Newest`, `Oldest`, `Highest LTV`, `Highest Coins`, `Most Orders`), CSV `Export` button, Row 2 status pills (`All`, `Unassigned`, `Important`, `Fraud`, `Banned`), and Row 3 segment pills (`All`, `Lead`, `Follow Up`, `Wholesale`, `Problem`).
  - Table header strip (`Checkbox | Name (Mail + Mobile + Location) | Life time Value | Coin Value | Remark | Action`) wrapped in a scoped horizontal scroll container (`min-w-[1080px]`).
  - Customer row cards (`min-h-[198px]`) featuring a `#E2E8F0` top strip with checkbox, copyable **`C-ID`** pill, **`Repeat Order: Total / Delivered (%) / Cancelled`**, and summary chips; body displays `SN` badge, `#28A8E7`-ringed avatar, contact details with WhatsApp/Messenger quick links, Bengali/English address, **Lifetime Value** (`৳`), **Coin Value**, **Remark** status/segment badges with quick edit modal, and **View / Edit Remark / Ban-Restore** actions.
  - Bottom common pagination bar (`TablePaginationFooter`) supporting bulk selected count, page size selector, page navigation, total records, and CSV export.

### 4.40. Blog Moderation & Product Highlights (`/blog-panel`, `BR-ADM-160`)

- **Sidebar Navigation:**
  - Added a dedicated top-level **`Blog`** accordion menu (`id: "blog"`) in the left sidebar (`src/config/navigation.ts`) with three submenus:
    - **`All Blogs`** (`/blog-panel`)
    - **`Pending Approval`** (`/blog-panel?status=Pending+Review`)
    - **`Published`** (`/blog-panel?status=Published`)
  - Navigating to `/blog-panel` automatically expands the **`Blog`** group in `Sidebar.tsx`.
- **Editorial Workflow (Client Submission → Admin Review & Approval):**
  - Storefront users create/submit blog posts from the client side (always entering as **`Pending Review`**).
  - Admins do **not** author client submissions directly from scratch here; instead they moderate, edit (`title`, `slug`, `category`, `excerpt`, `content`, `coverImageUrl`), attach an optional **`Admin Moderation Note`** (feedback for revision/rejection), and transition status across **`Pending Review`**, **`Published` (Approved)**, **`Needs Revision`**, and **`Rejected`**.
- **Mentioned / Highlighted Products per Blog:**
  - Each blog post supports linking an ordered list of catalog products (**`Mentioned Products`** tab inside the review modal and quick **`Manage Products`** trigger on every row).
  - Admins can search products by name, SKU, or category, toggle inclusion, clear all, and reorder products (Up/Down arrows) to control how highlighted products appear on the client-side blog details page.
  - Row cards show highlighted product SKU pills (`+N more` overflow).
  - **`Details Page Preview`** tab previews the edited article alongside the highlighted product cards (`SKU`, `name`, `price (৳)`, `View Product` CTA).
- **Filtering, Export & Pagination:**
  - KPI strip (`Pending Approval`, `Published Live`, `With Highlighted Products`, `Total Views`).
  - Search (ID, title, author, email, category), category dropdown, status pills with live counts, bulk row checkboxes, CSV export (`blogs-moderation.csv`), and shared **`TablePaginationFooter`**.
- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 12):**
  - Public: `POST /api/public/blogs`, `GET /api/public/blogs`, `GET /api/public/blogs/:slug`.
  - Admin: `GET /api/admin/blogs`, `GET/PATCH/DELETE /api/admin/blogs/:id`, `PATCH /api/admin/blogs/:id/status`, `PUT /api/admin/blogs/:id/products`, `GET /api/admin/blogs/export`.

### 4.41. API Integration Hub (`/api-integration/*`, `BR-ADM-161`)

- **Sidebar Navigation:**
  - Added a dedicated top-level **`API Integration`** accordion menu (`id: "api-integration"`) in `src/config/navigation.ts` with two submenus:
    - **`Courier API`** (`/api-integration/courier`)
    - **`Bulk SMS & OTP`** (`/api-integration/bulk-sms-otp`)
  - Navigating to `/api-integration/*` automatically expands **`API Integration`** in `Sidebar.tsx`.
- **Courier API Integration (`/api-integration/courier`):**
  - Supports **Steadfast Courier**, **Pathao Courier**, **RedX Delivery**, and **Paperfly**.
  - Provides enable/disable toggles, `Sandbox` / `Production` environment switcher, masked credential fields with show/hide eye buttons, copyable delivery-status webhook callback URLs, simulated **Test Connection**, and per-provider **Save**.
  - Includes **Default Courier & Auto-Dispatch Policy** (`defaultCourierId`, `syncIntervalMin`, and **`Auto-book on Order Approved`** toggle).
- **Bulk SMS & OTP Integration (`/api-integration/bulk-sms-otp`):**
  - Supports **BulkSMSBD**, **GreenWeb SMS**, **SSL Wireless**, and **Alpha SMS**.
  - Provides primary/standby gateway selection, enable/disable toggles, masked API key/token inputs, Sender ID (masking/non-masking), estimated SMS balance display, **Test**, and **Save** actions.
  - Includes **OTP Security & Rate Limits** (`4` / `6` digits, expiry seconds, max attempts, resend cooldown), **Send Test SMS (Simulated)** with BD phone validation (`01XXXXXXXXX`), and **Automated SMS & OTP Templates** (`auth.otp`, `order.created`, `order.shipped`, `order.delivered`) with variable placeholders (`{otp}`, `{name}`, `{order_id}`, `{amount}`, `{courier}`, `{tracking_url}`).
- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 13):**
  - Courier: `GET /api/admin/integrations/courier`, `PUT /api/admin/integrations/courier/:provider`, `POST /api/admin/integrations/courier/:provider/test`, `PATCH /api/admin/integrations/courier/settings`, `POST /webhooks/courier/:provider`.
  - Bulk SMS & OTP: `GET /api/admin/integrations/sms`, `PUT /api/admin/integrations/sms/:provider`, `POST /api/admin/integrations/sms/:provider/test`, `PATCH /api/admin/integrations/sms/otp-policy`, `PUT /api/admin/integrations/sms/templates`, `POST /api/admin/integrations/sms/send-test`.

### 4.42. Expanse Calculation Sidebar Menu (`BR-ADM-162`)

- Added a dedicated top-level **`Expanse Calculation`** accordion menu (`id: "expanse-calculation"`) in `src/config/navigation.ts`.
- Moved **`Expanse Report`** (`/statistics/expanse-report`) out of the **`Statistics`** menu into **`Expanse Calculation`**.
- Visiting `/statistics/expanse-report` now automatically expands **`Expanse Calculation`** instead of **`Statistics`** via sub-item route matching in `Sidebar.tsx`.
- **Monthly Table Column Headings:** The Expanse Report matrix table defaults to **`month`** grouping (instead of **`day`**), displaying recent month headings (`December`, `November`, `October`, `September`) rather than specific day labels (`20 March`, `12 February`). The `This Month Expense` tab dynamically targets the current/latest month bucket.

### 4.43. AI Management & Clear Cache Menus (`/ai-management`, `/clear-cache`, `BR-ADM-163`)

- Added two direct top-level navigation items in `src/config/navigation.ts` (and enabled direct `<Link>` navigation for sub-item-less top-level menus in `Sidebar.tsx`):
  - **`AI Management`** (`/ai-management`): Configures LLM provider (`Google Gemini`, `OpenAI`, `Anthropic Claude`), model, masked API key, temperature, max tokens, monthly spend cap, simulated prompt tester, and automation feature toggles.
  - **`Clear Cache`** (`/clear-cache`): Displays cache layer sizes (`catalog`, `banner`, `search`, `blog`, `media`, `route`), per-layer **`Clear`** triggers, **`Clear All Cache`** button, and recent purge activity logs.
- **Planned Backend Wire Contracts (Reference: `docs/API_SPECIFICATION.md` Section 14):**
  - AI: `GET/PUT /api/admin/ai/settings`, `POST /api/admin/ai/test`.
  - Cache: `GET /api/admin/cache/status`, `POST /api/admin/cache/clear`.

### 4.44. Landing Page Sidebar Menu (`/landing-page`, `BR-ADM-164`)

- Added top-level **`Landing Page`** menu (`id: "landing-page"`, `href: "/landing-page"`) directly below **`Project Builder`** in `src/config/navigation.ts` with active route mapping in `Sidebar.tsx`.
- Provides campaign landing page listing, search/status filters (`All`, `Published`, `Draft`), create/edit modal (`title`, `slug`, `linkedProduct`, `status`), quick status toggle, and delete actions using local preview state (`TODO: /api/admin/landing-pages`).
- **Sidebar Placement Updates:**
  - **`Settings`** menu is placed directly below **`Admin & User`** in `src/config/navigation.ts`.
  - **`Project Builder`** (`/products/project-builder`) is promoted to a direct top-level menu placed right below **`Products`** (removed from `Products.subItems`), with explicit route matching in `Sidebar.tsx` so it does not expand **`Products`**.

### 4.45. Manual Order Creation from Header `Add New` (`BR-ADM-165`)

- Clicking **`Add New` → `Create Order`** in the top header (`TopBar.tsx` / `TopBarPopovers.tsx`) opens **`CreateOrderModal.tsx`** globally from any admin route.
- **Purpose:** Enables admins to quickly record and track orders coming from **Messenger**, **WhatsApp**, **Walk-in Shop**, **Phone Call**, **Facebook**, or **Other** channels.
- **Key Requirements:**
  - **Products (Mandatory):** Searchable catalog picker supporting multiple products, quantity steppers (`-` / `+` / numeric input), removal, unit price, line subtotal, and stock display. Form requires at least 1 product.
  - **Linked User (Optional):** Searchable existing customer picker (`C-ID`, name, phone, email) that auto-fills name, phone, district, thana, and detailed address while remaining optional/clearable for guest or walk-in buyers.
  - **Customer & Delivery Info:** `Full Name *`, `Phone Number *`, `District` (defaulting delivery charge to `৳60` for `Dhaka City`, `৳120` outside Dhaka, `৳0` for `Walk-in Shop`), `Thana / Upazila` with suggestions, `Detailed Address` (English/Bengali; required for delivery orders), and optional `Order Note / Tracking Ref`.
  - **Payment Status & COD Value:** Supports **`Unpaid (Full COD)`**, **`Partially Paid (Advance)`**, and **`Paid`**, payment method (`Cash (Shop)`, `bKash`, `Nagad`, `Rocket`, `Bank Transfer`), editable delivery charge and discount, and auto-calculated **`COD Value = max(0, Grand Total - Paid Amount)`**.
- **Planned Backend Wire Contract (Reference: `e:\ckt\docs\api-specification.md` Section 16):** `POST /api/admin/orders/manual`.

---

## 5. Responsive Behavior & Accessibility

- **Mobile Viewports (< 1024px):**
  - Sidebar folds into a slide-over drawer with backdrop blur, triggered by mobile hamburger in TopBar.
  - TopBar rows wrap and support horizontal scrolling for omnichannel buttons and date presets.
- **Desktop Viewports (>= 1024px):**
  - Persistent 240px compact sidebar with floating collapse toggle (collapses to 70px).
  - Main shell transitions left margin dynamically (`lg:ml-[240px]` to `lg:ml-[70px]`).
- **Accessibility:**
  - High contrast ratio (WCAG 2.1 AA) between `#0C3B79`, `#1877F2`, and `#FFFFFF`.
  - Full keyboard focus navigation and `aria-label` attributes on icon-only buttons.

---

## 6. Strict Exclusion: No Backend / Database Decisions

In adherence to project rules, this specification avoids database definitions, table schemas, or ORM specifications, focusing strictly on user workflows, UX fidelity, and client business logic.
