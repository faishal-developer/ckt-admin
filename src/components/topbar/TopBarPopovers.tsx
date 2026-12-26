import React from "react";
import Link from "next/link";
import { QUICK_ADD_ACTIONS } from "@/config/topbar";
import { CustomDateRange } from "@/types/topbar";

export const QuickNotesPopover: React.FC<{
  note: string;
  onChange: (val: string) => void;
}> = ({ note, onChange }) => (
  <div className="absolute left-0 top-[48px] w-[calc(100vw-2rem)] max-w-xs sm:w-72 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-4 z-50 text-slate-800 animate-in fade-in duration-150">
    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
      <span className="text-xs font-bold text-[#0C3B79]">Admin Scratchpad</span>
      <span className="text-[10px] text-slate-400">Auto-saved</span>
    </div>
    <textarea
      value={note}
      onChange={(e) => onChange(e.target.value)}
      className="w-full mt-2 h-24 p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
      placeholder="Type administrative notes here..."
    />
  </div>
);

export const AddNewDropdown: React.FC<{
  onClose: () => void;
  onCreateOrder: () => void;
}> = ({ onClose, onCreateOrder }) => (
  <div className="absolute left-0 top-[46px] w-[calc(100vw-2rem)] max-w-xs sm:w-56 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-2 z-50 text-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
    {QUICK_ADD_ACTIONS.map((act) =>
      act.id === "create-order" ? (
        <button
          key={act.id}
          type="button"
          onClick={() => {
            onClose();
            onCreateOrder();
          }}
          className="w-full text-left block px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors group cursor-pointer"
        >
          <p className="text-xs font-bold text-[#0C3B79] group-hover:text-[#1877F2]">
            {act.label}
          </p>
          <p className="text-[10px] text-slate-500 leading-tight">
            {act.description}
          </p>
        </button>
      ) : (
        <Link
          key={act.id}
          href={act.href}
          onClick={onClose}
          className="block px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors group"
        >
          <p className="text-xs font-bold text-[#0C3B79] group-hover:text-[#1877F2]">
            {act.label}
          </p>
          <p className="text-[10px] text-slate-500 leading-tight">
            {act.description}
          </p>
        </Link>
      )
    )}
  </div>
);

export interface TopBarNotification {
  id: string;
  title: string;
  description: string;
  tone?: "default" | "warning" | "success" | "info";
}

const DEFAULT_NOTIFICATIONS: TopBarNotification[] = [
  {
    id: "n-1",
    title: "New Order #ORD-9421",
    description: "Tanvir Ahmed paid ৳3,450 via bKash.",
    tone: "success",
  },
  {
    id: "n-2",
    title: "Stock Alert: Raspberry Pi 5",
    description: "Only 14 units remaining in Dhaka warehouse.",
    tone: "warning",
  },
  {
    id: "n-3",
    title: "New Review Submitted",
    description: "5-star rating on ESP32 Development Board.",
    tone: "info",
  },
  {
    id: "n-4",
    title: "New Order #ORD-9420",
    description: "Nusrat Jahan placed a COD order for ৳2,180.",
    tone: "success",
  },
  {
    id: "n-5",
    title: "Low Stock: Arduino Uno R3 DIP",
    description: "Only 9 units left — consider reordering soon.",
    tone: "warning",
  },
  {
    id: "n-6",
    title: "Customer Message Received",
    description: "Abdul Kuddus asked about bulk sensor pricing.",
    tone: "info",
  },
  {
    id: "n-7",
    title: "Payment Verified #ORD-9418",
    description: "Nagad payment of ৳5,120 confirmed.",
    tone: "success",
  },
  {
    id: "n-8",
    title: "Flash Sale Ending Soon",
    description: "Summer Flash Sale expires in 2 hours.",
    tone: "warning",
  },
  {
    id: "n-9",
    title: "New Return Request #RET-114",
    description: "SG90 Servo Motor reported loose shaft.",
    tone: "warning",
  },
  {
    id: "n-10",
    title: "New Order #ORD-9417",
    description: "Farhana Akter paid ৳1,640 via SSLCommerz.",
    tone: "success",
  },
  {
    id: "n-11",
    title: "Stock Alert: Li-Ion 18650 Pack",
    description: "Only 6 packs remaining in central stock.",
    tone: "warning",
  },
  {
    id: "n-12",
    title: "New Review Submitted",
    description: "4-star rating on Soldering Iron Kit 60W.",
    tone: "info",
  },
  {
    id: "n-13",
    title: "Courier Delivered #ORD-9409",
    description: "Pathao confirmed delivery inside Dhaka (DNCC).",
    tone: "success",
  },
  {
    id: "n-14",
    title: "New Question on Product",
    description: "Is USB-C 65W charger compatible with Pi 5?",
    tone: "info",
  },
  {
    id: "n-15",
    title: "New Order #ORD-9415",
    description: "Rakib Hasan placed an order for ৳4,890.",
    tone: "success",
  },
  {
    id: "n-16",
    title: "Coupon Limit Reached",
    description: "ROBOTICS10 reached 100/100 redemptions.",
    tone: "warning",
  },
  {
    id: "n-17",
    title: "Blog Comment Pending",
    description: "New comment awaiting approval on ESP32 guide.",
    tone: "info",
  },
];

const MAX_POPOVER_NOTIFICATIONS = 10;

export const NotificationsPopover: React.FC<{
  notifications?: TopBarNotification[];
  onClose?: () => void;
}> = ({ notifications = DEFAULT_NOTIFICATIONS, onClose }) => {
  const visibleNotifications = notifications.slice(0, MAX_POPOVER_NOTIFICATIONS);
  const hasMore = notifications.length > MAX_POPOVER_NOTIFICATIONS;

  return (
    <div className="absolute right-0 top-[48px] w-[calc(100vw-2rem)] max-w-xs sm:w-80 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-4 z-50 text-slate-800 animate-in fade-in duration-150">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <span className="text-xs font-bold text-[#0C3B79]">Live System Alerts</span>
        <span className="text-[10px] text-emerald-600 font-semibold">
          {notifications.length} Unread
        </span>
      </div>
      <div className="divide-y divide-slate-100 text-xs mt-2 max-h-72 overflow-y-auto pr-1">
        {visibleNotifications.map((item) => (
          <div key={item.id} className="py-2">
            <p className="font-semibold text-slate-800">{item.title}</p>
            <p
              className={`text-[11px] ${
                item.tone === "warning" ? "text-amber-600" : "text-slate-500"
              }`}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
      {hasMore && (
        <div className="pt-2.5 mt-2 border-t border-slate-100">
          <Link
            href="/reminders?tab=notification"
            onClick={onClose}
            className="w-full h-[32px] rounded-full bg-[#F1F5F9] hover:bg-[#1877F2] text-[#1877F2] hover:text-white text-xs font-semibold flex items-center justify-center transition-colors"
          >
            See All
          </Link>
        </div>
      )}
    </div>
  );
};

export const RemindersPopover: React.FC = () => (
  <div className="absolute left-0 sm:left-auto sm:right-0 top-[38px] w-[calc(100vw-2rem)] max-w-xs sm:w-72 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-3 z-50 text-slate-800 animate-in fade-in duration-150">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-bold text-[#0C3B79]">Pending Reminders</span>
      <Link
        href="/reminders"
        className="text-[11px] font-semibold text-[#1877F2] hover:underline"
      >
        View All
      </Link>
    </div>
    <ul className="text-xs space-y-1.5 text-slate-600">
      <li className="flex items-center gap-1.5">⏰ Reorder ESP32 shipment from Shenzhen</li>
      <li className="flex items-center gap-1.5">⏰ Review 12 pending customer reviews</li>
      <li className="flex items-center gap-1.5">⏰ Verify merchant bank payout</li>
    </ul>
  </div>
);

export const CustomDatePopover: React.FC<{
  range: CustomDateRange;
  onChange: (range: CustomDateRange) => void;
  onApply: () => void;
}> = ({ range, onChange, onApply }) => (
  <div className="absolute right-0 top-[38px] w-[calc(100vw-2rem)] max-w-xs sm:w-64 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-4 z-50 text-slate-800 animate-in fade-in duration-150">
    <span className="text-xs font-bold text-[#0C3B79] block mb-2">Select Date Range</span>
    <div className="space-y-2 text-xs">
      <div>
        <label className="block text-[11px] text-slate-500 font-medium">From Date</label>
        <input
          type="date"
          value={range.from}
          onChange={(e) => onChange({ ...range, from: e.target.value })}
          className="w-full mt-1 p-1.5 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
        />
      </div>
      <div>
        <label className="block text-[11px] text-slate-500 font-medium">To Date</label>
        <input
          type="date"
          value={range.to}
          onChange={(e) => onChange({ ...range, to: e.target.value })}
          className="w-full mt-1 p-1.5 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
        />
      </div>
      <button
        type="button"
        onClick={onApply}
        className="w-full mt-2 py-1.5 bg-[#1877F2] text-white font-bold rounded-md hover:bg-blue-600 transition-colors"
      >
        Apply Filter
      </button>
    </div>
  </div>
);

export const ClientUrlPopover: React.FC<{
  title?: string;
  description?: string;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: (val: string) => void;
  onSave: () => void;
  onClose: () => void;
}> = ({
  title = "Client Side URL",
  description = "No client-side link is configured yet. Enter the URL below to save it.",
  placeholder = "https://example.com",
  value,
  error,
  onChange,
  onSave,
  onClose,
}) => (
  <div className="absolute left-0 top-[48px] w-[calc(100vw-2rem)] max-w-xs sm:w-80 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-4 z-50 text-slate-800 animate-in fade-in duration-150">
    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
      <span className="text-xs font-bold text-[#0C3B79]">{title}</span>
      <span className="text-[10px] text-slate-400">Saved locally</span>
    </div>
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
      className="mt-2 space-y-2 text-xs"
    >
      <p className="text-[11px] text-slate-500">{description}</p>
      <input
        type="text"
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
      />
      {error && <p className="text-[11px] text-red-600">{error}</p>}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 rounded-md border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-1.5 rounded-md bg-[#1877F2] text-white font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
        >
          Save Link
        </button>
      </div>
    </form>
  </div>
);
