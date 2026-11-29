import { AdminShell } from "@/components/layout/AdminShell";
import { Plus, Search, CreditCard, Banknote } from "lucide-react";

const QUICK_POS_ITEMS = [
  { sku: "DEV-ARD-001", name: "Arduino Uno R3", price: 850, category: "MCU" },
  { sku: "DEV-ESP-002", name: "ESP32-WROOM-32D", price: 490, category: "IoT" },
  { sku: "PWR-LM2-009", name: "LM2596 Buck Module", price: 95, category: "Power" },
  { sku: "ROB-SG9-012", name: "SG90 Micro Servo", price: 140, category: "Robotics" },
  { sku: "TLS-YIH-033", name: "Yihua 936 Station", price: 2650, category: "Tools" },
  { sku: "SBC-RPI-005", name: "Raspberry Pi 5 8GB", price: 10500, category: "SBC" },
];

export default function PosPage() {
  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              <span>Operations</span>
              <span>/</span>
              <span className="text-[#1877F2]">Point of Sale</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0C3B79] tracking-tight mt-1">
              Terminal POS & Counter Checkout
            </h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Rapid barcode scanning, instant receipt printing, and in-person store sales.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Terminal #01 Online (Dhaka Store)
            </span>
          </div>
        </div>

        {/* 2-Column POS Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Catalog & Fast Item Selector */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-[#E7EBF2] shadow-xs flex items-center gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Scan barcode or type SKU / part name..."
                  className="w-full pl-10 pr-4 py-2 bg-[#F1F4F7] rounded-xl text-xs font-medium text-[#0C3B79] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
                />
              </div>
              <button
                type="button"
                className="px-4 py-2 bg-[#0C3B79] text-white text-xs font-bold rounded-xl hover:bg-blue-900 transition-colors"
              >
                Scan Barcode
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {QUICK_POS_ITEMS.map((item) => (
                <div
                  key={item.sku}
                  className="bg-white rounded-2xl p-4 border border-[#E7EBF2] shadow-xs hover:border-[#1877F2] cursor-pointer transition-all flex flex-col justify-between h-32 group"
                >
                  <div>
                    <span className="text-[10px] font-bold text-[#1877F2] uppercase">{item.category}</span>
                    <h3 className="text-xs font-bold text-[#0C3B79] line-clamp-2 mt-0.5 group-hover:text-[#1877F2]">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-black text-[#0C3B79]">৳{item.price}</span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded-lg bg-[#E7EBF2] text-[#0C3B79] flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 1 Col: Active Register Receipt */}
          <div className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-[#0C3B79]">Current Register Invoice</h2>
              <span className="text-xs font-mono text-slate-500">INV-8842</span>
            </div>

            <div className="space-y-3 text-xs divide-y divide-slate-100">
              <div className="pt-2 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#0C3B79]">Arduino Uno R3</p>
                  <p className="text-[11px] text-slate-400">1x ৳850</p>
                </div>
                <span className="font-bold text-slate-700">৳850</span>
              </div>
              <div className="pt-2 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#0C3B79]">ESP32-WROOM-32D</p>
                  <p className="text-[11px] text-slate-400">2x ৳490</p>
                </div>
                <span className="font-bold text-slate-700">৳980</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>৳1,830</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>VAT (0%)</span>
                <span>৳0</span>
              </div>
              <div className="flex justify-between text-base font-black text-[#0C3B79] pt-1 border-t border-slate-100">
                <span>Payable Total</span>
                <span>৳1,830</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                className="py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-colors shadow-xs"
              >
                <Banknote size={16} />
                <span>Cash Paid</span>
              </button>
              <button
                type="button"
                className="py-2.5 rounded-xl bg-[#1877F2] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-blue-600 transition-colors shadow-xs"
              >
                <CreditCard size={16} />
                <span>bKash / Card</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
