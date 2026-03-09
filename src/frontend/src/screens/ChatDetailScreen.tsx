import { type Chat, type Message, mockMessages } from "@/data/mockData";
import {
  ArrowLeft,
  Mic,
  Paperclip,
  Phone,
  Send,
  Smile,
  Video,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  chat: Chat;
  onBack: () => void;
}

const waveHeights = [
  { id: "w0", h: 3 },
  { id: "w1", h: 5 },
  { id: "w2", h: 7 },
  { id: "w3", h: 4 },
  { id: "w4", h: 8 },
  { id: "w5", h: 6 },
  { id: "w6", h: 5 },
  { id: "w7", h: 7 },
  { id: "w8", h: 4 },
  { id: "w9", h: 6 },
];

function VoiceMessage({ sent, duration }: { sent: boolean; duration: string }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl min-w-[140px] ${
        sent ? "msg-sent" : "bg-muted"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center ${
          sent ? "bg-white/20" : "bg-primary/10"
        }`}
      >
        <Mic size={16} className={sent ? "text-white" : "text-primary"} />
      </div>
      <div className="flex-1">
        <div className="flex gap-0.5 items-center h-6">
          {waveHeights.map((w) => (
            <div
              key={w.id}
              className={`w-1 rounded-full ${sent ? "bg-white/70" : "bg-primary/50"}`}
              style={{ height: `${w.h * 3}px` }}
            />
          ))}
        </div>
      </div>
      <span
        className={`text-xs font-medium ${
          sent ? "text-white/80" : "text-muted-foreground"
        }`}
      >
        {duration}
      </span>
    </div>
  );
}

export default function ChatDetailScreen({ chat, onBack }: Props) {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputText, setInputText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: String(Date.now()),
      text: inputText.trim(),
      type: "text",
      sent: true,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => {
      const next = [...prev, newMsg];
      setTimeout(
        () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
      return next;
    });
    setInputText("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="wave-gradient px-3 pt-12 pb-3 flex items-center gap-3">
        <button
          type="button"
          data-ocid="chat.back.button"
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors"
          onClick={onBack}
        >
          <ArrowLeft size={22} />
        </button>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0"
          style={{ backgroundColor: chat.avatarColor }}
        >
          {chat.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm leading-tight truncate">
            {chat.name}
          </div>
          <div className="text-white/70 text-xs">
            {chat.isOnline
              ? "Online"
              : chat.isGroup
                ? "4 members"
                : "Last seen recently"}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors"
          >
            <Video size={20} />
          </button>
          <button
            type="button"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors"
          >
            <Phone size={20} />
          </button>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
        style={{ background: "oklch(var(--background))" }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.sent ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[72%] ${
                  msg.sent ? "items-end" : "items-start"
                } flex flex-col`}
              >
                {msg.type === "voice" ? (
                  <VoiceMessage
                    sent={msg.sent}
                    duration={msg.duration || "0:10"}
                  />
                ) : (
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.sent
                        ? "msg-sent rounded-br-sm"
                        : "bg-card text-foreground rounded-bl-sm shadow-xs"
                    }`}
                  >
                    {msg.text}
                  </div>
                )}
                <span
                  className={`text-[10px] mt-1 ${
                    msg.sent ? "text-primary/50" : "text-muted-foreground"
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      <div className="flex items-end gap-2 px-3 py-3 bg-card border-t border-border">
        <button
          type="button"
          data-ocid="chat.attachment.button"
          className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
        >
          <Paperclip size={20} />
        </button>
        <div className="flex-1 flex items-end gap-2 bg-muted rounded-2xl px-3 py-2">
          <input
            data-ocid="chat.input"
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none"
          />
          <button
            type="button"
            data-ocid="chat.emoji.button"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Smile size={18} />
          </button>
        </div>
        {inputText.trim() ? (
          <button
            type="button"
            data-ocid="chat.send_button"
            className="w-10 h-10 wave-gradient rounded-full flex items-center justify-center flex-shrink-0"
            style={{ boxShadow: "0 4px 16px rgba(33,150,243,0.4)" }}
            onClick={sendMessage}
          >
            <Send size={18} className="text-white" />
          </button>
        ) : (
          <button
            type="button"
            data-ocid="chat.voice.button"
            className="w-10 h-10 wave-gradient rounded-full flex items-center justify-center flex-shrink-0"
            style={{ boxShadow: "0 4px 16px rgba(33,150,243,0.4)" }}
          >
            <Mic size={18} className="text-white" />
          </button>
        )}
      </div>
    </div>
  );
}
