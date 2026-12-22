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
} from "lucide-react";
import { AdminShell } from "@/components/layout/AdminShell";

type TaskPriority = "high" | "medium" | "low";

interface AdminTaskItem {
  id: string;
  title: string;
  priority: TaskPriority;
  dueTime: string;
  completed: boolean;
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
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueTime, setDueTime] = useState("05:00 PM");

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

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: trimmed,
        priority,
        dueTime: dueTime.trim() || "Today",
        completed: false,
        assignedBy: "Admin",
      },
      ...prev,
    ]);
    setTitle("");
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
      <div className="w-full max-w-[1080px] mx-auto py-4 space-y-5">
        {/* Header */}
        <div className="bg-white rounded-[6px] border border-[#E2E8F0] shadow-2xs p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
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

        {/* Add Task Form */}
        <form
          onSubmit={handleAddTask}
          className="bg-white rounded-[6px] border border-[#E2E8F0] shadow-2xs p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new admin task for today..."
            className="flex-1 h-9 px-3 rounded-[5px] border border-[#CBD5E1] text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="h-9 px-2.5 rounded-[5px] border border-[#CBD5E1] bg-white text-xs font-medium text-[#475569] focus:outline-none focus:border-[#1877F2]"
          >
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
          <input
            type="text"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            placeholder="Due time"
            className="w-full sm:w-28 h-9 px-3 rounded-[5px] border border-[#CBD5E1] text-xs text-[#475569] focus:outline-none focus:border-[#1877F2]"
          />
          <button
            type="submit"
            className="h-9 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </form>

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
                    <span
                      className={`text-sm font-medium truncate ${
                        task.completed
                          ? "line-through text-[#94A3B8]"
                          : "text-[#1E293B]"
                      }`}
                    >
                      {task.title}
                    </span>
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
    </AdminShell>
  );
}
