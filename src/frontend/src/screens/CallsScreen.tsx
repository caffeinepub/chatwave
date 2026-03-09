import { mockCalls } from "@/data/mockData";
import {
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Search,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function CallsScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockCalls.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const directionIcon = (direction: string) => {
    if (direction === "incoming")
      return <PhoneIncoming size={14} className="text-green-500" />;
    if (direction === "outgoing")
      return <PhoneOutgoing size={14} className="text-primary" />;
    return <PhoneMissed size={14} className="text-destructive" />;
  };

  const directionLabel = (direction: string) => {
    if (direction === "incoming") return "Incoming";
    if (direction === "outgoing") return "Outgoing";
    return "Missed";
  };

  const directionColor = (direction: string) => {
    if (direction === "incoming") return "text-green-500";
    if (direction === "outgoing") return "text-primary";
    return "text-destructive";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-card border-b border-border">
        <span className="text-xl font-bold wave-gradient-text tracking-tight font-display">
          Calls
        </span>
      </div>

      <div className="px-4 py-3 bg-card">
        <div className="flex items-center gap-3 bg-muted rounded-2xl px-4 py-2.5">
          <Search size={16} className="text-muted-foreground" />
          <input
            data-ocid="calls.search.input"
            type="text"
            placeholder="Search calls..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-background">
        {filtered.map((call, i) => {
          const ocid = `calls.item.${i + 1}` as const;
          return (
            <motion.div
              key={call.id}
              data-ocid={ocid}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="flex items-center gap-3 px-4 py-3.5 border-b border-border/50 hover:bg-muted/40 transition-colors"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
                style={{ backgroundColor: call.avatarColor }}
              >
                {call.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-foreground">
                  {call.name}
                </div>
                <div
                  className={`flex items-center gap-1 text-xs ${directionColor(call.direction)}`}
                >
                  {directionIcon(call.direction)}
                  <span>
                    {directionLabel(call.direction)} · {call.datetime}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="w-9 h-9 rounded-full flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
              >
                {call.type === "video" ? (
                  <Video size={18} />
                ) : (
                  <Phone size={18} />
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <button
        type="button"
        data-ocid="calls.new_call.button"
        className="absolute bottom-20 right-4 w-14 h-14 wave-gradient rounded-full flex items-center justify-center"
        style={{ boxShadow: "0 6px 24px rgba(33,150,243,0.4)" }}
      >
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}
