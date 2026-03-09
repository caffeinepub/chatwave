import { Toaster } from "@/components/ui/sonner";
import type { Chat } from "@/data/mockData";
import CallsScreen from "@/screens/CallsScreen";
import ChatDetailScreen from "@/screens/ChatDetailScreen";
import ChatsScreen from "@/screens/ChatsScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import StatusScreen from "@/screens/StatusScreen";
import { Circle, MessageCircle, Phone, Settings } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Tab = "chats" | "status" | "calls" | "settings";

const tabs: { id: Tab; label: string; icon: typeof MessageCircle }[] = [
  { id: "chats", label: "Chats", icon: MessageCircle },
  { id: "status", label: "Status", icon: Circle },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("chats");
  const [openChat, setOpenChat] = useState<Chat | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleToggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen bg-muted flex items-center justify-center p-4 ${darkMode ? "dark" : ""}`}
    >
      <div
        className="relative bg-background rounded-[2.5rem] overflow-hidden phone-shadow"
        style={{
          width: "100%",
          maxWidth: "430px",
          height: "90vh",
          maxHeight: "900px",
        }}
      >
        <div className="h-full flex flex-col">
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {openChat ? (
                <motion.div
                  key="chat-detail"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                  className="absolute inset-0"
                >
                  <ChatDetailScreen
                    chat={openChat}
                    onBack={() => setOpenChat(null)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  {activeTab === "chats" && (
                    <ChatsScreen onOpenChat={(chat) => setOpenChat(chat)} />
                  )}
                  {activeTab === "status" && <StatusScreen />}
                  {activeTab === "calls" && <CallsScreen />}
                  {activeTab === "settings" && (
                    <SettingsScreen
                      darkMode={darkMode}
                      onToggleDark={handleToggleDark}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!openChat && (
            <div
              className="tab-bar-blur bg-card/95 border-t border-border flex items-stretch"
              style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const ocid = `nav.${tab.id}.tab` as const;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    data-ocid={ocid}
                    className="flex-1 flex flex-col items-center gap-1 py-2.5 transition-all"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <div
                      className={`relative p-1.5 rounded-xl transition-all duration-200 ${
                        isActive ? "wave-gradient" : ""
                      }`}
                    >
                      <tab.icon
                        size={20}
                        className={
                          isActive ? "text-white" : "text-muted-foreground"
                        }
                        strokeWidth={isActive ? 2.5 : 1.8}
                      />
                      {tab.id === "chats" && isActive && (
                        <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-destructive rounded-full" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-semibold transition-colors ${
                        isActive
                          ? "wave-gradient-text"
                          : "text-muted-foreground"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
