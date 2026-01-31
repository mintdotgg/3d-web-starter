"use client";

import { cn } from "@/lib/utils";

interface ControlsHelpProps {
  controls?: {
    key: string;
    action: string;
  }[];
  className?: string;
}

const defaultControls = [
  { key: "W", action: "Forward" },
  { key: "S", action: "Back" },
  { key: "A", action: "Left" },
  { key: "D", action: "Right" },
  { key: "Shift", action: "Run" },
];

export function ControlsHelp({
  controls = defaultControls,
  className,
}: ControlsHelpProps) {
  return (
    <div
      className={cn(
        "p-4 bg-black/40 backdrop-blur-sm rounded-xl",
        className
      )}
    >
      <p className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
        Controls
      </p>
      <div className="space-y-2">
        {controls.map(({ key, action }) => (
          <div key={key} className="flex items-center gap-3 text-sm">
            <kbd className="min-w-[2rem] px-2 py-1 text-center text-xs font-mono bg-white/10 rounded text-white/70">
              {key}
            </kbd>
            <span className="text-white/50">{action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
