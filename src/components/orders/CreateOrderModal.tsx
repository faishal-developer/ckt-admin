"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Store,
  Trash2,
  User,
  Wallet,
  X,
} from "lucide-react";

type OrderSource =
  | "Messenger"
  | "WhatsApp"
  | "Walk-in Shop"
  | "Phone Call"
  | "Facebook"
  | "Other";

type PaymentStatus = "unpaid" | "partial" | "paid";

type PaymentMethod =
  | "Cash (Shop)"
  | "bKash"
  | "Nagad"
  | "Rocket"
  | "Bank Transfer";

interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface ExistingCustomer {
  id: string;
  cid: string;
  name: string;
  phone: string;
  email: string;
  district: string;
  thana: string;
  address: string;
}

interface SelectedOrderItem {
  product: CatalogProduct;
  quantity: number;
}

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: (orderId: string) => void;
}

// TODO: Replace with GET /api/admin/products/search when backend is wired.
const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "prd-101",
    sku: "ESP32-DEV-V1",
    name: "ESP32 WiFi + Bluetooth DevKit V1 (30 Pin)",
    category: "IoT & Wireless",
    price: 520,
    stock: 64,
  },
  {
    id: "prd-102",
    sku: "ARD-UNO-R3",
    name: "Arduino Uno R3 SMD Development Board with Cable",
    category: "Microcontrollers",
    price: 580,
    stock: 112,
  },
  {
    id: "prd-103",
    sku: "L298N-DRV",
    name: "L298N Dual H-Bridge Motor Driver Module",
    category: "Robotics & Motors",
    price: 165,
    stock: 89,
  },
  {
    id: "prd-104",
    sku: "HC-SR04",
    name: "HC-SR04 Ultrasonic Distance Sensor",
    category: "Sensors",
    price: 95,
    stock: 210,
  },
  {
    id: "prd-105",
    sku: "RPI5-8GB",
    name: "Raspberry Pi 5 Model B (8GB RAM)",
    category: "Single Board Computers",
    price: 11800,
    stock: 9,
  },
  {
    id: "prd-106",
    sku: "LIPO-3S-2200",
    name: "11.1V 2200mAh 35C 3S LiPo Battery Pack",
    category: "Power & Battery",
    price: 1850,
    stock: 18,
  },
  {
    id: "prd-107",
    sku: "DHT22-SENS",
    name: "DHT22 / AM2302 Digital Temp & Humidity Sensor",
    category: "Sensors",
    price: 290,
    stock: 76,
  },
  {
    id: "prd-108",
    sku: "OLED-096-I2C",
    name: "0.96 inch I2C OLED Display (Blue/Yellow)",
    category: "Displays",
    price: 260,
    stock: 94,
  },
];

// TODO: Replace with GET /api/admin/customers?search= when backend is wired.
const EXISTING_CUSTOMERS: ExistingCustomer[] = [
  {
    id: "cust-001",
    cid: "#2105",
    name: "MD Rafiqul Islam",
    phone: "01712345678",
    email: "rafiqul.islam@gmail.com",
    district: "Gaibandha",
    thana: "Sundarganj",
    address: "হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা",
  },
  {
    id: "cust-002",
    cid: "#2104",
    name: "Nusrat Jahan",
    phone: "01819876543",
    email: "nusrat.jahan@outlook.com",
    district: "Dhaka City",
    thana: "Dhanmondi",
    address: "House 14, Road 27, Dhanmondi, Dhaka",
  },
  {
    id: "cust-003",
    cid: "#2103",
    name: "Tanvir Ahmed",
    phone: "01911223344",
    email: "tanvir.ahmed@yahoo.com",
    district: "Dhaka City",
    thana: "Mirpur",
    address: "Section 10, Block C, Mirpur, Dhaka",
  },
  {
    id: "cust-004",
    cid: "#2101",
    name: "Sadia Afrin",
    phone: "01755667788",
    email: "sadia.afrin@gmail.com",
    district: "Sylhet",
    thana: "Sylhet Sadar",
    address: "Zindabazar, Sylhet Sadar, Sylhet",
  },
];

const ORDER_SOURCES: { id: OrderSource; label: string }[] = [
  { id: "Messenger", label: "Messenger" },
  { id: "WhatsApp", label: "WhatsApp" },
  { id: "Walk-in Shop", label: "Walk-in Shop" },
  { id: "Phone Call", label: "Phone Call" },
  { id: "Facebook", label: "Facebook" },
  { id: "Other", label: "Other" },
];

const DISTRICTS = [
  "Dhaka City",
  "Dhaka District (Suburbs)",
  "Gazipur",
  "Narayanganj",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Cumilla",
  "Bogura",
  "Gaibandha",
  "Noakhali",
  "Jessore",
];

const THANA_SUGGESTIONS: Record<string, string[]> = {
  "Dhaka City": [
    "Mirpur",
    "Dhanmondi",
    "Uttara",
    "Gulshan",
    "Banani",
    "Mohammadpur",
    "Motijheel",
    "Badda",
    "Jatrabari",
    "Rampura",
    "Khilgaon",
    "Farmgate",
  ],
  "Dhaka District (Suburbs)": ["Savar", "Ashulia", "Keraniganj", "Dhamrai"],
  Gazipur: ["Gazipur Sadar", "Tongi", "Kaliakair", "Sreepur"],
  Chattogram: ["Agrabad", "Panchlaish", "Kotwali", "Mirsharai", "Hathazari"],
  Sylhet: ["Sylhet Sadar", "Amberkhana", "Beanibazar", "Moulvibazar"],
  Gaibandha: ["Sundarganj", "Gaibandha Sadar", "Gobindaganj", "Palashbari"],
};

function formatBdt(amount: number): string {
  return `৳${Math.max(0, Math.round(amount)).toLocaleString("en-US")}`;
}

export const CreateOrderModal: React.FC<CreateOrderModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const [source, setSource] = useState<OrderSource>("Messenger");

  // Mandatory products
  const [productQuery, setProductQuery] = useState("");
  const [items, setItems] = useState<SelectedOrderItem[]>([]);

  // Optional linked user
  const [userQuery, setUserQuery] = useState("");
  const [linkedUser, setLinkedUser] = useState<ExistingCustomer | null>(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Customer & Shipping details
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Dhaka City");
  const [thana, setThana] = useState("");
  const [detailsAddress, setDetailsAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");

  // Payment & COD
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("unpaid");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("bKash");
  const [deliveryCharge, setDeliveryCharge] = useState(60);
  const [discount, setDiscount] = useState(0);
  const [advancePaid, setAdvancePaid] = useState(0);

  // Feedback
  const [error, setError] = useState<string | null>(null);
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const matchingProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return CATALOG_PRODUCTS.slice(0, 6);
    return CATALOG_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [productQuery]);

  const matchingUsers = useMemo(() => {
    const q = userQuery.trim().toLowerCase();
    if (!q) return EXISTING_CUSTOMERS;
    return EXISTING_CUSTOMERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q) ||
        u.cid.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [userQuery]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const effectiveDelivery = source === "Walk-in Shop" ? 0 : Math.max(0, deliveryCharge);
  const grandTotal = Math.max(0, subtotal + effectiveDelivery - Math.max(0, discount));

  const effectivePaid =
    paymentStatus === "paid"
      ? grandTotal
      : paymentStatus === "partial"
      ? Math.min(grandTotal, Math.max(0, advancePaid))
      : 0;

  const codValue = Math.max(0, grandTotal - effectivePaid);

  const resetForm = () => {
    setSource("Messenger");
    setProductQuery("");
    setItems([]);
    setUserQuery("");
    setLinkedUser(null);
    setShowUserDropdown(false);
    setCustomerName("");
    setPhone("");
    setDistrict("Dhaka City");
    setThana("");
    setDetailsAddress("");
    setOrderNote("");
    setPaymentStatus("unpaid");
    setPaymentMethod("bKash");
    setDeliveryCharge(60);
    setDiscount(0);
    setAdvancePaid(0);
    setError(null);
    setCreatedOrderId(null);
  };

  if (!isOpen) return null;

  const handleSourceChange = (next: OrderSource) => {
    setSource(next);
    if (next === "Walk-in Shop") {
      setDeliveryCharge(0);
      setPaymentMethod("Cash (Shop)");
      setPaymentStatus("paid");
    } else if (deliveryCharge === 0) {
      setDeliveryCharge(district === "Dhaka City" ? 60 : 120);
      if (paymentStatus === "paid") setPaymentStatus("unpaid");
    }
  };

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrict(nextDistrict);
    if (source !== "Walk-in Shop") {
      setDeliveryCharge(nextDistrict === "Dhaka City" ? 60 : 120);
    }
  };

  const handleAddProduct = (product: CatalogProduct) => {
    setError(null);
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, nextQty: number) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: nextQty } : i
      )
    );
  };

  const handleSelectUser = (user: ExistingCustomer) => {
    setLinkedUser(user);
    setCustomerName(user.name);
    setPhone(user.phone);
    setDistrict(user.district);
    setThana(user.thana);
    setDetailsAddress(user.address);
    if (source !== "Walk-in Shop") {
      setDeliveryCharge(user.district === "Dhaka City" ? 60 : 120);
    }
    setUserQuery("");
    setShowUserDropdown(false);
    setError(null);
  };

  const handleClearUser = () => {
    setLinkedUser(null);
    setUserQuery("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError("Please add at least one product (mandatory).");
      return;
    }
    if (!customerName.trim()) {
      setError("Customer name is required.");
      return;
    }
    if (!phone.trim()) {
      setError("Customer phone number is required.");
      return;
    }
    if (source !== "Walk-in Shop" && !detailsAddress.trim()) {
      setError("Detailed shipping address is required for delivery orders.");
      return;
    }

    setError(null);
    const orderId = `#ORD-2026-${Math.floor(800 + Math.random() * 199)}`;

    // TODO: Wire POST /api/admin/orders/manual with payload:
    // {
    //   source, customerId: linkedUser?.id ?? null,
    //   customer: { name: customerName, phone, district, thana, address: detailsAddress },
    //   items: items.map(i => ({ productId: i.product.id, sku: i.product.sku, quantity: i.quantity, unitPrice: i.product.price })),
    //   pricing: { subtotal, deliveryCharge: effectiveDelivery, discount, grandTotal },
    //   payment: { status: paymentStatus, method: paymentMethod, paidAmount: effectivePaid, codValue },
    //   note: orderNote,
    // }
    setCreatedOrderId(orderId);
    onCreated?.(orderId);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-5xl max-h-[94vh] bg-white rounded-[10px] border border-[#CBD5E1] shadow-2xl flex flex-col overflow-hidden text-slate-800">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-[#0C3B79] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-[6px] bg-white/15 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold leading-tight truncate">
                Create Manual Order (Admin)
              </h2>
              <p className="text-[11px] text-white/75 truncate">
                Track Messenger, WhatsApp, Phone, or Walk-in Shop orders
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            aria-label="Close Create Order modal"
            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Success Confirmation View */}
        {createdOrderId ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#0C3B79]">
                Order Created (Local Preview)
              </h3>
              <p className="text-sm text-[#475569]">
                Order ID{" "}
                <span className="font-mono font-bold text-[#1877F2]">
                  {createdOrderId}
                </span>{" "}
                • Source: <strong>{source}</strong> • {items.length} product(s)
              </p>
            </div>
            <div className="max-w-sm mx-auto rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs space-y-1.5 text-left">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Customer</span>
                <span className="font-bold text-[#1E293B]">
                  {customerName} ({phone})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Grand Total</span>
                <span className="font-bold text-[#0C3B79]">
                  {formatBdt(grandTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Paid Amount</span>
                <span className="font-bold text-emerald-700">
                  {formatBdt(effectivePaid)}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-1.5">
                <span className="font-bold text-[#334155]">COD Value</span>
                <span className="font-extrabold text-amber-700">
                  {formatBdt(codValue)}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold cursor-pointer"
              >
                + Create Another Order
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="h-[38px] px-5 rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              {error && (
                <div className="p-3 rounded-[6px] bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              {/* Order Source Bar */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0C3B79] uppercase tracking-wider flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Order Source / Channel *</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {ORDER_SOURCES.map((s) => {
                    const active = source === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSourceChange(s.id)}
                        className={`h-[32px] px-3.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? "bg-[#1877F2] border-[#1877F2] text-white shadow-xs"
                            : "bg-[#F9FAFB] border-[#CBD5E1] text-[#334155] hover:bg-slate-100"
                        }`}
                      >
                        {(s.id === "Messenger" || s.id === "WhatsApp") && (
                          <MessageCircle className="w-3 h-3" />
                        )}
                        {s.id === "Walk-in Shop" && <Store className="w-3 h-3" />}
                        {s.id === "Phone Call" && <Phone className="w-3 h-3" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2-Column Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Left Column: Mandatory Products */}
                <div className="space-y-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold text-[#0C3B79] uppercase tracking-wider flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#1877F2]" />
                      <span>
                        Products <span className="text-red-600">*</span>
                      </span>
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#CBD5E1] text-[10px] font-bold text-[#0C3B79]">
                      {items.length} added
                    </span>
                  </div>

                  {/* Product Search */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={productQuery}
                      onChange={(e) => setProductQuery(e.target.value)}
                      placeholder="Search product by name, SKU, or category..."
                      className="w-full h-[38px] pl-9 pr-3 rounded-full bg-white border border-slate-200 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                    />
                  </div>

                  {/* Search Results */}
                  <div className="bg-white border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] max-h-[190px] overflow-y-auto">
                    {matchingProducts.length === 0 ? (
                      <div className="p-3 text-center text-xs text-[#64748B]">
                        No matching products found.
                      </div>
                    ) : (
                      matchingProducts.map((p) => {
                        const alreadyAdded = items.some(
                          (i) => i.product.id === p.id
                        );
                        return (
                          <div
                            key={p.id}
                            className="p-2.5 flex items-center justify-between gap-2 hover:bg-slate-50"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#1E293B] truncate">
                                {p.name}
                              </div>
                              <div className="text-[11px] text-[#64748B]">
                                {p.sku} •{" "}
                                <span className="font-bold text-[#0C3B79]">
                                  {formatBdt(p.price)}
                                </span>{" "}
                                • {p.stock} in stock
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleAddProduct(p)}
                              className={`h-[28px] px-2.5 rounded-full text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer border ${
                                alreadyAdded
                                  ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                                  : "bg-[#1877F2] border-[#1877F2] text-white hover:bg-[#166FE5]"
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                              <span>{alreadyAdded ? "Add +1" : "Add"}</span>
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Selected Order Items */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-bold text-[#475569]">
                      Selected Order Items ({items.length})
                    </div>
                    {items.length === 0 ? (
                      <div className="p-4 border-2 border-dashed border-[#CBD5E1] rounded-[6px] text-center text-xs text-[#64748B] bg-white">
                        Add at least 1 product from the search list above.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[210px] overflow-y-auto pr-0.5">
                        {items.map(({ product, quantity }) => (
                          <div
                            key={product.id}
                            className="p-2.5 rounded-[6px] bg-white border border-[#CBD5E1] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#0C3B79] truncate">
                                {product.name}
                              </div>
                              <div className="text-[11px] text-[#64748B]">
                                {formatBdt(product.price)} × {quantity} ={" "}
                                <strong className="text-[#1E293B]">
                                  {formatBdt(product.price * quantity)}
                                </strong>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateQty(product.id, quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-6 h-6 rounded border border-[#CBD5E1] bg-[#F8FAFC] flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <input
                                type="number"
                                min={1}
                                value={quantity}
                                onChange={(e) =>
                                  handleUpdateQty(
                                    product.id,
                                    Math.max(1, Number(e.target.value) || 1)
                                  )
                                }
                                className="w-10 h-6 text-center rounded border border-[#CBD5E1] text-xs font-bold"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateQty(product.id, quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="w-6 h-6 rounded border border-[#CBD5E1] bg-[#F8FAFC] flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleUpdateQty(product.id, 0)}
                                aria-label="Remove product"
                                className="w-6 h-6 ml-0.5 rounded border border-red-200 bg-red-50 text-red-600 flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Optional User + Customer Info + Payment */}
                <div className="space-y-4">
                  {/* Optional Link Existing User */}
                  <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-extrabold text-[#0C3B79] uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[#1877F2]" />
                        <span>Link Registered User (Optional)</span>
                      </h3>
                      {linkedUser && (
                        <button
                          type="button"
                          onClick={handleClearUser}
                          className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {linkedUser ? (
                      <div className="px-3 py-2 rounded-[6px] bg-blue-50 border border-blue-200 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-[#0C3B79]">
                            {linkedUser.name}
                          </span>{" "}
                          <span className="font-mono text-[11px] text-[#1877F2]">
                            ({linkedUser.cid})
                          </span>
                          <div className="text-[11px] text-[#475569]">
                            {linkedUser.phone} • {linkedUser.email}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={userQuery}
                          onFocus={() => setShowUserDropdown(true)}
                          onChange={(e) => {
                            setUserQuery(e.target.value);
                            setShowUserDropdown(true);
                          }}
                          placeholder="Search user by C-ID, name, phone, or leave blank..."
                          className="w-full h-[36px] pl-9 pr-3 rounded-[5px] bg-white border border-slate-200 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                        />
                        {showUserDropdown && (
                          <div className="absolute left-0 right-0 top-[40px] bg-white border border-[#CBD5E1] rounded-[6px] shadow-lg z-20 max-h-[160px] overflow-y-auto divide-y divide-gray-100">
                            {matchingUsers.map((u) => (
                              <button
                                key={u.id}
                                type="button"
                                onClick={() => handleSelectUser(u)}
                                className="w-full text-left px-3 py-2 hover:bg-blue-50 text-xs cursor-pointer"
                              >
                                <div className="font-bold text-[#0C3B79]">
                                  {u.name}{" "}
                                  <span className="font-mono text-[10px] text-[#1877F2]">
                                    {u.cid}
                                  </span>
                                </div>
                                <div className="text-[10px] text-[#64748B]">
                                  {u.phone} • {u.district}, {u.thana}
                                </div>
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => setShowUserDropdown(false)}
                              className="w-full text-center py-1.5 text-[11px] font-semibold text-[#64748B] hover:bg-slate-50 cursor-pointer"
                            >
                              Close
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Customer & Address Details */}
                  <div className="bg-white border border-[#CBD5E1] rounded-[8px] p-4 space-y-3">
                    <h3 className="text-xs font-extrabold text-[#0C3B79] uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#1877F2]" />
                      <span>Customer &amp; Delivery Info</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Customer name"
                          className="w-full h-[36px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="01XXXXXXXXX"
                          className="w-full h-[36px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          District
                        </label>
                        <select
                          value={district}
                          onChange={(e) => handleDistrictChange(e.target.value)}
                          className="w-full h-[36px] px-2.5 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs"
                        >
                          {DISTRICTS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          Thana / Upazila
                        </label>
                        <input
                          type="text"
                          list="ckt-thana-suggestions"
                          value={thana}
                          onChange={(e) => setThana(e.target.value)}
                          placeholder="e.g. Mirpur / Sundarganj"
                          className="w-full h-[36px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs"
                        />
                        <datalist id="ckt-thana-suggestions">
                          {(THANA_SUGGESTIONS[district] ?? []).map((t) => (
                            <option key={t} value={t} />
                          ))}
                        </datalist>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          Detailed Address{" "}
                          {source !== "Walk-in Shop" && (
                            <span className="text-red-600">*</span>
                          )}
                        </label>
                        <textarea
                          value={detailsAddress}
                          onChange={(e) => setDetailsAddress(e.target.value)}
                          rows={2}
                          placeholder="House, road, area (English or বাংলা)"
                          className="w-full p-2.5 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs resize-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          Order Note / Tracking Ref (Optional)
                        </label>
                        <input
                          type="text"
                          value={orderNote}
                          onChange={(e) => setOrderNote(e.target.value)}
                          placeholder="e.g. Messenger chat ID, counter receipt, delivery instruction"
                          className="w-full h-[36px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment & COD Section */}
              <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-4 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4">
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold text-[#0C3B79] uppercase tracking-wider flex items-center gap-1.5">
                    <Wallet className="w-4 h-4 text-[#1877F2]" />
                    <span>Payment Status &amp; COD</span>
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: "unpaid", label: "Unpaid (Full COD)" },
                        { id: "partial", label: "Partially Paid (Advance)" },
                        { id: "paid", label: "Paid" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentStatus(opt.id)}
                        className={`h-[32px] px-3.5 rounded-full text-xs font-semibold border cursor-pointer ${
                          paymentStatus === opt.id
                            ? "bg-[#0C3B79] border-[#0C3B79] text-white"
                            : "bg-white border-[#CBD5E1] text-[#334155] hover:bg-slate-100"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#334155] mb-1">
                        Delivery Charge (৳)
                      </label>
                      <input
                        type="number"
                        min={0}
                        disabled={source === "Walk-in Shop"}
                        value={effectiveDelivery}
                        onChange={(e) =>
                          setDeliveryCharge(Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-full h-[36px] px-3 rounded-[5px] bg-white border border-slate-200 text-xs disabled:bg-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#334155] mb-1">
                        Discount (৳)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={discount}
                        onChange={(e) =>
                          setDiscount(Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-full h-[36px] px-3 rounded-[5px] bg-white border border-slate-200 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#334155] mb-1">
                        Payment Method
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value as PaymentMethod)
                        }
                        disabled={paymentStatus === "unpaid"}
                        className="w-full h-[36px] px-2.5 rounded-[5px] bg-white border border-slate-200 text-xs disabled:bg-slate-100"
                      >
                        <option value="Cash (Shop)">Cash (Shop)</option>
                        <option value="bKash">bKash</option>
                        <option value="Nagad">Nagad</option>
                        <option value="Rocket">Rocket</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                      </select>
                    </div>
                  </div>

                  {paymentStatus === "partial" && (
                    <div className="max-w-xs">
                      <label className="block text-[11px] font-bold text-[#334155] mb-1">
                        Advance Paid Amount (৳)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={grandTotal}
                        value={advancePaid}
                        onChange={(e) =>
                          setAdvancePaid(Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-full h-[36px] px-3 rounded-[5px] bg-white border border-[#1877F2] text-xs font-bold"
                      />
                    </div>
                  )}
                </div>

                {/* Summary Box */}
                <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 space-y-2 text-xs flex flex-col justify-center">
                  <div className="flex justify-between text-[#475569]">
                    <span>Products Subtotal</span>
                    <span className="font-semibold">{formatBdt(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#475569]">
                    <span>Delivery Charge</span>
                    <span className="font-semibold">
                      {formatBdt(effectiveDelivery)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#475569]">
                    <span>Discount</span>
                    <span className="font-semibold text-rose-600">
                      -{formatBdt(discount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-[#0C3B79] border-t border-gray-200 pt-2">
                    <span>Grand Total</span>
                    <span>{formatBdt(grandTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#059669] font-bold">
                    <span>Paid Amount</span>
                    <span>{formatBdt(effectivePaid)}</span>
                  </div>
                  <div className="flex justify-between items-center px-3 py-2 rounded-[5px] bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-sm">
                    <span>COD Value</span>
                    <span>{formatBdt(codValue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <span className="text-[11px] text-[#64748B]">
                Local preview mode — wire to{" "}
                <code className="font-mono">POST /api/admin/orders/manual</code>{" "}
                when backend is ready.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    onClose();
                  }}
                  className="h-[38px] px-4 rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[38px] px-6 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  Create Order ({formatBdt(grandTotal)})
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
