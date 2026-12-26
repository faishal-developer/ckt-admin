"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  Trash2,
  UserCog,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/layout/AdminShell";

type TaskPriority = "high" | "medium" | "low";

interface AdminTaskItem {
  id: string;
  title: string;
  description?: string;
  category?: string;
  priority: TaskPriority;
  dueDate?: string;
  dueTime: string;
  completed: boolean;
  assignedTo?: string;
  assignedBy: string;
}

const INITIAL_ADMIN_TASKS: AdminTaskItem[] = [
  {
    id: "task-1",
    title: "Verify pending bKash payments for morning orders",
    priority: "high",
    dueTime: "11:00 AM",
    completed: false,
    assignedBy: "Admin",
  },
  {
    id: "task-2",
    title: "Confirm restock PO for ESP32-WROOM and Arduino Uno R3",
    priority: "high",
    dueTime: "12:30 PM",
    completed: false,
    assignedBy: "Admin",
  },
  {
    id: "task-3",
    title: "Review and approve 5 pending customer product reviews",
    priority: "medium",
    dueTime: "02:00 PM",
    completed: true,
    assignedBy: "Admin",
  },
  {
    id: "task-4",
    title: "Update homepage banner for Weekend Robotics Combo",
    priority: "medium",
    dueTime: "03:30 PM",
    completed: false,
    assignedBy: "Admin",
  },
  {
    id: "task-5",
    title: "Follow up with Pathao Courier on 2 delayed Dhaka City parcels",
    priority: "high",
    dueTime: "04:00 PM",
    completed: false,
    assignedBy: "Admin",
  },
  {
    id: "task-6",
    title: "Audit SKU pricing on newly added LiPo battery packs",
    priority: "low",
    dueTime: "05:30 PM",
    completed: false,
    assignedBy: "Admin",
  },
  {
    id: "task-7",
    title: "Export daily sales summary before end of shift",
    priority: "medium",
    dueTime: "06:30 PM",
    completed: false,
    assignedBy: "Admin",
  },
];

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  high: "bg-red-50 text-red-700 border-red-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  low: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function TodayTasksPage() {
  // TODO (Backend Direction): Load & persist admin-defined tasks via DB/API when ready.
  const [tasks, setTasks] = useState<AdminTaskItem[]>(INITIAL_ADMIN_TASKS);
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Add Task modal fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Operations");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("17:00");
  const [assignedTo, setAssignedTo] = useState("Admin");

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      pending: tasks.length - done,
      done,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "pending") return tasks.filter((t) => !t.completed);
    if (filter === "done") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const formatTime12h = (time24: string) => {
    if (!time24) return "Today";
    const [hStr, mStr] = time24.split(":");
    const h = parseInt(hStr, 10);
    const m = parseInt(mStr, 10);
    if (Number.isNaN(h) || Number.isNaN(m)) return time24;
    const meridiem = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${meridiem}`;
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("Operations");
    setPriority("medium");
    setDueDate("");
    setDueTime("17:00");
    setAssignedTo("Admin");
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: trimmed,
        description: description.trim() || undefined,
        category,
        priority,
        dueDate: dueDate || undefined,
        dueTime: formatTime12h(dueTime),
        completed: false,
        assignedTo: assignedTo.trim() || "Admin",
        assignedBy: "Admin",
      },
      ...prev,
    ]);
    resetForm();
    setIsAddModalOpen(false);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AdminShell>
      <div className="w-full mx-auto py-2 space-y-3">
        {/* Header */}
        <div className="px-1 py-1.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Link
              href="/"
              className="mt-0.5 w-8 h-8 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0C3B79] transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-[#0C3B79]">Today Task</h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F1FD] text-[#1877F2] text-[11px] font-semibold">
                  <UserCog className="w-3 h-3" />
                  Admin Defined
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Tasks defined and managed manually by the admin team for today.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <div className="px-3 py-1.5 rounded-[5px] bg-[#F1F4F7] border border-[#E2EDF4] font-semibold text-[#0C3B79]">
              Total: {stats.total}
            </div>
            <div className="px-3 py-1.5 rounded-[5px] bg-amber-50 border border-amber-200 font-semibold text-amber-700">
              Pending: {stats.pending}
            </div>
            <div className="px-3 py-1.5 rounded-[5px] bg-emerald-50 border border-emerald-200 font-semibold text-emerald-700">
              Done: {stats.done}
            </div>
          </div>
        </div>

        {/* Add Task Action Row */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="h-9 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Filter Bar + Task List */}
        <div className="bg-white rounded-[6px] border border-[#E2E8F0] shadow-2xs overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E2EDF4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(["all", "pending", "done"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    filter === tab
                      ? "bg-[#1877F2] text-white"
                      : "bg-[#F1F4F7] text-[#475569] hover:bg-[#E2EDF4]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[#64748B]">
              Showing {filteredTasks.length} task{filteredTasks.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="divide-y divide-[#F1F4F7]">
            {filteredTasks.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#64748B]">
                No tasks match this filter.
              </div>
            ) : (
              filteredTasks.map((task, idx) => (
                <div
                  key={task.id}
                  className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleToggleTask(task.id)}
                      className="text-[#1877F2] shrink-0 cursor-pointer"
                      aria-label={task.completed ? "Mark task pending" : "Mark task done"}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#94A3B8] hover:text-[#1877F2]" />
                      )}
                    </button>
                    <span className="w-6 h-[22px] rounded-[2px] bg-[#F1F4F7] text-[#475569] text-[11px] font-medium flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-medium truncate ${
                          task.completed
                            ? "line-through text-[#94A3B8]"
                            : "text-[#1E293B]"
                        }`}
                      >
                        {task.title}
                      </div>
                      {(task.description || task.category || task.assignedTo) && (
                        <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[11px] text-[#64748B]">
                          {task.category && (
                            <span className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#475569] font-medium">
                              {task.category}
                            </span>
                          )}
                          {task.assignedTo && (
                            <span>Assigned: {task.assignedTo}</span>
                          )}
                          {task.description && (
                            <span className="truncate max-w-[360px]">
                              • {task.description}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-[4px] border text-[10px] font-semibold uppercase ${PRIORITY_STYLES[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#64748B] w-20 justify-end">
                      <Clock className="w-3 h-3" />
                      {task.dueTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteTask(task.id)}
                      className="p-1.5 rounded text-[#94A3B8] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddModalOpen(false);
          }}
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-[8px] shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F9FAFB] border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#0C3B79]">Add New Task</h2>
                <p className="text-[11px] text-[#64748B]">
                  Create a task for today with priority, category, and schedule.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Task Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Verify pending bKash payments"
                  className="w-full h-9 px-3 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Description / Notes
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add helpful instructions, order IDs, or checklist details..."
                  className="w-full p-2.5 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 bg-white text-xs font-medium text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  >
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 bg-white text-xs font-medium text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  >
                    <option value="Operations">Operations</option>
                    <option value="Order">Order</option>
                    <option value="Inventory">Inventory</option>
                    <option value="Support">Support</option>
                    <option value="Marketing">Marketing</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Due Time
                  </label>
                  <input
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Assign To
                  </label>
                  <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 bg-white text-xs font-medium text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  >
                    <option value="Admin">Admin</option>
                    <option value="MD Abdul Kuddus">MD Abdul Kuddus</option>
                    <option value="Support Team">Support Team</option>
                    <option value="Warehouse Team">Warehouse Team</option>
                    <option value="Courier Ops">Courier Ops</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setIsAddModalOpen(false);
                  }}
                  className="h-9 px-4 rounded-[5px] bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#4D4D4D] cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
