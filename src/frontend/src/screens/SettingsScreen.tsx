import { Switch } from "@/components/ui/switch";
import {
  Bell,
  ChevronRight,
  HardDrive,
  HelpCircle,
  MessageCircle,
  Moon,
  Shield,
  Sun,
  User,
  UserPlus,
} from "lucide-react";

interface Props {
  darkMode: boolean;
  onToggleDark: () => void;
}

const settingsItems = [
  { icon: User, label: "Account", sub: "Privacy, security, change number" },
  {
    icon: Shield,
    label: "Privacy",
    sub: "Block contacts, disappearing messages",
  },
  {
    icon: MessageCircle,
    label: "Chats",
    sub: "Theme, wallpapers, chat backup",
  },
  { icon: Bell, label: "Notifications", sub: "Message, group & call tones" },
  {
    icon: HardDrive,
    label: "Storage and Data",
    sub: "Network usage, auto-download",
  },
  {
    icon: HelpCircle,
    label: "Help",
    sub: "Help centre, contact us, privacy policy",
  },
  {
    icon: UserPlus,
    label: "Invite a Friend",
    sub: "Share ChatWave with friends",
  },
];

export default function SettingsScreen({ darkMode, onToggleDark }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-12 pb-4 bg-card border-b border-border">
        <span className="text-xl font-bold wave-gradient-text tracking-tight font-display">
          Settings
        </span>
      </div>

      <div className="flex-1 overflow-y-auto bg-background">
        <div
          data-ocid="settings.profile.card"
          className="m-4 p-4 bg-card rounded-2xl border border-border flex items-center gap-4 shadow-soft"
        >
          <div className="w-16 h-16 rounded-full wave-gradient flex items-center justify-center">
            <span className="text-white font-bold text-xl">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-foreground text-base">You</div>
            <div className="text-sm text-muted-foreground truncate">
              Hey there! I am using ChatWave
            </div>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </div>

        <div className="mx-4 mb-4 p-4 bg-card rounded-2xl border border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? (
              <Moon size={20} className="text-primary" />
            ) : (
              <Sun size={20} className="text-primary" />
            )}
            <div>
              <div className="font-semibold text-sm text-foreground">
                Dark Mode
              </div>
              <div className="text-xs text-muted-foreground">
                {darkMode ? "Dark theme active" : "Light theme active"}
              </div>
            </div>
          </div>
          <Switch
            data-ocid="settings.dark_mode.switch"
            checked={darkMode}
            onCheckedChange={onToggleDark}
          />
        </div>

        <div className="mx-4 bg-card rounded-2xl border border-border overflow-hidden">
          {settingsItems.map((item, i) => (
            <button
              type="button"
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-muted/50 transition-colors text-left ${
                i < settingsItems.length - 1 ? "border-b border-border/60" : ""
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-foreground">
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {item.sub}
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 py-8">
          <img
            src="/assets/generated/chatwave-logo-transparent.dim_200x200.png"
            alt="ChatWave"
            className="w-12 h-12"
          />
          <div className="text-sm text-muted-foreground font-medium">
            ChatWave v1.0.0
          </div>
          <div className="text-xs text-muted-foreground/60">
            End-to-end encrypted
          </div>
        </div>

        <div className="pb-6 text-center">
          <p className="text-[11px] text-muted-foreground/50">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
