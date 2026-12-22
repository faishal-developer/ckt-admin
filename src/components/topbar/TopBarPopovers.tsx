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

export const NotificationsPopover: React.FC = () => (
  <div className="absolute right-0 top-[48px] w-[calc(100vw-2rem)] max-w-xs sm:w-80 bg-white rounded-xl shadow-2xl border border-[#E7EBF2] p-4 z-50 text-slate-800 animate-in fade-in duration-150">
    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
      <span className="text-xs font-bold text-[#0C3B79]">Live System Alerts</span>
      <span className="text-[10px] text-emerald-600 font-semibold">17 Unread</span>
    </div>
    <div className="divide-y divide-slate-100 text-xs mt-2 max-h-60 overflow-y-auto">
      <div className="py-2">
        <p className="font-semibold text-slate-800">New Order #ORD-9421</p>
        <p className="text-[11px] text-slate-500">Tanvir Ahmed paid ৳3,450 via bKash.</p>
      </div>
      <div className="py-2">
        <p className="font-semibold text-slate-800">Stock Alert: Raspberry Pi 5</p>
        <p className="text-[11px] text-amber-600">Only 14 units remaining in Dhaka warehouse.</p>
      </div>
      <div className="py-2">
        <p className="font-semibold text-slate-800">New Review Submitted</p>
        <p className="text-[11px] text-slate-500">5-star rating on ESP32 Development Board.</p>
      </div>
    </div>
  </div>
);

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
