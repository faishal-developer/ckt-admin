import { AdminShell } from "@/components/layout/AdminShell";
import { Plus, Filter } from "lucide-react";

const BLOG_POSTS = [
  {
    id: "BLG-108",
    title: "ESP32 WiFi Mesh Networking: Complete Hardware Setup Guide",
    author: "Engr. Nayeem Islam",
    category: "IoT & Wireless",
    views: "18,420",
    date: "Today at 10:15 AM",
    status: "Pending Review",
  },
  {
    id: "BLG-107",
    title: "Building an Autonomous Obstacle Avoidance Robot with Arduino",
    author: "Robotics Club BUET",
    category: "Robotics & AI",
    views: "12,980",
    date: "Yesterday",
    status: "Pending Review",
  },
  {
    id: "BLG-106",
    title: "LiPo Battery Safety & Power Management for Drone Pilots",
    author: "Faishal Mahmud",
    category: "Power Systems",
    views: "34,100",
    date: "Nov 14, 2026",
    status: "Published",
  },
  {
    id: "BLG-105",
    title: "Raspberry Pi 5 vs Pi 4: Real-World Benchmark in Bangladesh",
    author: "Circuit Point Editorial",
    category: "Single Board Computers",
    views: "45,800",
    date: "Nov 12, 2026",
    status: "Published",
  },
  {
    id: "BLG-104",
    title: "PID Controller Tuning on DC Motors Using Optical Encoders",
    author: "Dr. Farhan Kabir",
    category: "Embedded Systems",
    views: "8,940",
    date: "Nov 10, 2026",
    status: "Published",
  },
];

export default function BlogPanelPage() {
  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              <span>Editorial</span>
              <span>/</span>
              <span className="text-[#1877F2]">Blog Panel</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0C3B79] tracking-tight mt-1">
              Blog Panel & Editorial Desk (13 Pending)
            </h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Review authored tutorials, moderate maker community contributions, and publish official hardware guides.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-2 bg-white border border-[#E7EBF2] text-[#0C3B79] px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors shadow-xs"
            >
              <Filter size={14} className="text-[#1877F2]" />
              <span>Filter Posts</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-2 bg-[#1877F2] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-blue-600 transition-colors shadow-xs"
            >
              <Plus size={14} />
              <span>Write Article</span>
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs">
            <span className="text-xs font-semibold text-[#64748B] uppercase">Total Published</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#0C3B79]">52</span>
              <span className="text-xs font-bold text-emerald-600">Active live</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs">
            <span className="text-xs font-semibold text-[#64748B] uppercase">Pending Moderation</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-rose-600">13</span>
              <span className="text-xs font-bold text-rose-600">Badge count</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs">
            <span className="text-xs font-semibold text-[#64748B] uppercase">Total Lifetime Views</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#1877F2]">248.5K</span>
              <span className="text-xs font-bold text-emerald-600">+18% this month</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs">
            <span className="text-xs font-semibold text-[#64748B] uppercase">Registered Authors</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#0C3B79]">28</span>
              <span className="text-xs font-bold text-[#1877F2]">Makers & Labs</span>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-2xl border border-[#E7EBF2] shadow-xs overflow-hidden">
          <div className="p-5 border-b border-[#E7EBF2] flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0C3B79]">Recent Editorial Submissions</h2>
            <span className="text-xs text-[#64748B]">Showing 5 of 65 articles</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E7EBF2] text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                  <th className="py-3 px-5">Article ID</th>
                  <th className="py-3 px-5">Headline Title</th>
                  <th className="py-3 px-5">Author</th>
                  <th className="py-3 px-5">Category</th>
                  <th className="py-3 px-5 text-right">Views</th>
                  <th className="py-3 px-5 text-center">Status</th>
                  <th className="py-3 px-5 text-right">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EBF2] text-xs">
                {BLOG_POSTS.map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-5 font-mono text-[11px] font-bold text-[#1877F2]">
                      {post.id}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-[#0C3B79] max-w-sm truncate">
                      {post.title}
                    </td>
                    <td className="py-3.5 px-5 text-[#334155]">{post.author}</td>
                    <td className="py-3.5 px-5 text-[#64748B]">{post.category}</td>
                    <td className="py-3.5 px-5 text-right font-bold text-[#0C3B79]">{post.views}</td>
                    <td className="py-3.5 px-5 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          post.status === "Published"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right text-[#64748B]">{post.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
