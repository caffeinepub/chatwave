import { mockStatuses } from "@/data/mockData";
import { Camera, Plus } from "lucide-react";
import { motion } from "motion/react";

export default function StatusScreen() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-card border-b border-border">
        <span className="text-xl font-bold wave-gradient-text tracking-tight font-display">
          Status
        </span>
      </div>

      <div className="flex-1 overflow-y-auto bg-background">
        <div className="px-4 py-3">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            My Status
          </span>
        </div>
        <button
          type="button"
          data-ocid="status.my_status.button"
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/60 transition-colors border-b border-border/50"
        >
          <div className="relative">
            <div className="w-12 h-12 rounded-full wave-gradient flex items-center justify-center">
              <span className="text-white font-semibold text-sm">Me</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 wave-gradient rounded-full flex items-center justify-center border-2 border-card">
              <Plus size={10} className="text-white" />
            </div>
          </div>
          <div className="flex-1 text-left">
            <div className="font-semibold text-sm text-foreground">
              My Status
            </div>
            <div className="text-xs text-muted-foreground">
              Tap to add status update
            </div>
          </div>
          <Camera size={18} className="text-muted-foreground" />
        </button>

        <div className="px-4 py-3 mt-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Recent Updates
          </span>
        </div>

        {mockStatuses.map((status, i) => {
          const ocid = `status.item.${i + 1}` as const;
          return (
            <motion.button
              type="button"
              key={status.id}
              data-ocid={ocid}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/60 transition-colors border-b border-border/50"
            >
              <div className="status-ring flex-shrink-0">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                  style={{ backgroundColor: status.avatarColor }}
                >
                  {status.initials}
                </div>
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold text-sm text-foreground">
                  {status.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {status.time}
                </div>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: Math.min(status.count, 5) }, (_, j) => (
                    <div
                      key={`bar-${status.id}-${j}`}
                      className="h-0.5 w-4 wave-gradient rounded-full"
                    />
                  ))}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {status.count} update{status.count !== 1 ? "s" : ""}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
