import { type Chat, mockChats } from "@/data/mockData";
import { CheckCheck, MoreVertical, Plus, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Props {
  onOpenChat: (chat: Chat) => void;
}

export default function ChatsScreen({ onOpenChat }: Props) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockChats.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          <img
            src="/assets/generated/chatwave-logo-transparent.dim_200x200.png"
            alt="ChatWave"
            className="w-8 h-8"
          />
          <span className="text-xl font-bold wave-gradient-text tracking-tight font-display">
            ChatWave
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="chats.search.button"
            className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          >
            <Search size={20} />
          </button>
          <button
            type="button"
            className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="px-4 py-3 bg-card">
        <div className="flex items-center gap-3 bg-muted rounded-2xl px-4 py-2.5">
          <Search size={16} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
      </div>

      <div
        data-ocid="chats.list"
        className="flex-1 overflow-y-auto bg-background"
      >
        {filtered.map((chat, i) => {
          const ocid = `chats.item.${i + 1}` as const;
          return (
            <motion.button
              type="button"
              key={chat.id}
              data-ocid={ocid}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/60 active:bg-muted transition-colors border-b border-border/50"
              onClick={() => onOpenChat(chat)}
            >
              <div className="relative flex-shrink-0">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                  style={{ backgroundColor: chat.avatarColor }}
                >
                  {chat.initials}
                </div>
                {chat.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-card" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-semibold text-sm text-foreground truncate">
                    {chat.name}
                  </span>
                  <span
                    className={`text-xs flex-shrink-0 ml-2 ${
                      chat.unread > 0
                        ? "wave-gradient-text font-semibold"
                        : "text-muted-foreground"
                    }`}
                  >
                    {chat.timestamp}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 min-w-0">
                    {!chat.isGroup && chat.unread === 0 && (
                      <CheckCheck
                        size={14}
                        className="text-accent flex-shrink-0"
                      />
                    )}
                    <span className="text-xs text-muted-foreground truncate">
                      {chat.lastMessage}
                    </span>
                  </div>
                  {chat.unread > 0 && (
                    <div className="wave-gradient w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                      <span className="text-white text-[10px] font-bold">
                        {chat.unread > 9 ? "9+" : chat.unread}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        data-ocid="chats.new_chat.button"
        className="absolute bottom-20 right-4 w-14 h-14 wave-gradient rounded-full flex items-center justify-center shadow-soft"
        style={{ boxShadow: "0 6px 24px rgba(33,150,243,0.4)" }}
      >
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}
