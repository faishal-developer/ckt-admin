"use client";

import React from "react";
import { Layers } from "lucide-react";
import { BuildProject } from "./types";

interface ProjectSelectorStripProps {
  projects: BuildProject[];
  activeProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  isLoading?: boolean;
}

export const ProjectSelectorStrip: React.FC<ProjectSelectorStripProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#E2EDF4] border border-[#1877F2] rounded-[5px] p-3 flex gap-3 overflow-x-auto no-scrollbar">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-[200px] h-[60px] shrink-0 rounded-[5px] bg-white/70 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full bg-[#E2EDF4] border border-[#1877F2] rounded-[5px] p-3 flex items-center gap-3 overflow-x-auto no-scrollbar">
      {projects.length === 0 ? (
        <div className="text-sm text-[#4D4D4D] py-3 px-2">
          No projects configured yet. Click <strong>+ Add New/Edit Project</strong> to create one.
        </div>
      ) : (
        projects.map((project) => {
          const isActive = project.id === activeProjectId;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              className={`w-[200px] h-[60px] shrink-0 rounded-[5px] px-2.5 flex items-center gap-2.5 transition-all cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] text-[#F2F2F2] shadow-sm border border-[#1877F2]"
                  : "bg-white text-[#4D4D4D] border border-[#9CA3AF] hover:border-[#1877F2]"
              }`}
            >
              <div className="w-[49px] h-[49px] shrink-0 rounded-full bg-[#F9FAFB] border border-[#E2E8F0] overflow-hidden flex items-center justify-center">
                {project.iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.iconUrl}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Layers className="w-5 h-5 text-[#1877F2]" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-bold truncate uppercase tracking-wide">
                  {project.name}
                </p>
                {!project.isActive && (
                  <span
                    className={`inline-block text-[10px] font-medium px-1.5 py-0.2 rounded ${
                      isActive ? "bg-white/20 text-white" : "bg-[#FF3300]/10 text-[#FF3300]"
                    }`}
                  >
                    Inactive
                  </span>
                )}
              </div>
            </button>
          );
        })
      )}
    </div>
  );
};
