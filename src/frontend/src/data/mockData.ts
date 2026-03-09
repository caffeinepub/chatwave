export interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isGroup: boolean;
  avatarColor: string;
  initials: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  text?: string;
  type: "text" | "voice" | "image";
  sent: boolean;
  timestamp: string;
  duration?: string;
}

export interface StatusUpdate {
  id: string;
  name: string;
  time: string;
  count: number;
  avatarColor: string;
  initials: string;
}

export interface CallRecord {
  id: string;
  name: string;
  type: "voice" | "video";
  direction: "incoming" | "outgoing" | "missed";
  datetime: string;
  avatarColor: string;
  initials: string;
}

export const mockChats: Chat[] = [
  {
    id: "1",
    name: "Sophia Martinez",
    lastMessage: "Can we meet tomorrow? 😊",
    timestamp: "10:42 AM",
    unread: 3,
    isGroup: false,
    avatarColor: "#FF6B9D",
    initials: "SM",
    isOnline: true,
  },
  {
    id: "2",
    name: "Dev Team 🚀",
    lastMessage: "Jake: The build is finally passing!",
    timestamp: "9:15 AM",
    unread: 12,
    isGroup: true,
    avatarColor: "#6C5CE7",
    initials: "DT",
  },
  {
    id: "3",
    name: "Liam Johnson",
    lastMessage: "I sent you the files 📎",
    timestamp: "Yesterday",
    unread: 0,
    isGroup: false,
    avatarColor: "#00B894",
    initials: "LJ",
    isOnline: false,
  },
  {
    id: "4",
    name: "Emma & Friends 🌸",
    lastMessage: "Emma: Who is coming to the party?",
    timestamp: "Yesterday",
    unread: 5,
    isGroup: true,
    avatarColor: "#E17055",
    initials: "EF",
  },
  {
    id: "5",
    name: "Noah Williams",
    lastMessage: "👍",
    timestamp: "Mon",
    unread: 0,
    isGroup: false,
    avatarColor: "#0984E3",
    initials: "NW",
    isOnline: true,
  },
  {
    id: "6",
    name: "Olivia Chen",
    lastMessage: "That sounds amazing! Let's do it",
    timestamp: "Mon",
    unread: 1,
    isGroup: false,
    avatarColor: "#A29BFE",
    initials: "OC",
    isOnline: false,
  },
  {
    id: "7",
    name: "Weekend Hikers 🏔️",
    lastMessage: "Sam: Trail map shared",
    timestamp: "Sun",
    unread: 0,
    isGroup: true,
    avatarColor: "#55EFC4",
    initials: "WH",
  },
  {
    id: "8",
    name: "Ethan Brown",
    lastMessage: "Voice message",
    timestamp: "Sun",
    unread: 0,
    isGroup: false,
    avatarColor: "#FD79A8",
    initials: "EB",
    isOnline: false,
  },
];

export const mockMessages: Message[] = [
  {
    id: "1",
    text: "Hey! How are you doing? 😊",
    type: "text",
    sent: false,
    timestamp: "10:30 AM",
  },
  {
    id: "2",
    text: "I'm great! Just finished a long meeting. What about you?",
    type: "text",
    sent: true,
    timestamp: "10:31 AM",
  },
  {
    id: "3",
    text: "Haha, meetings all day here too! Are we still on for tomorrow?",
    type: "text",
    sent: false,
    timestamp: "10:33 AM",
  },
  {
    id: "4",
    type: "voice",
    sent: true,
    timestamp: "10:35 AM",
    duration: "0:24",
  },
  {
    id: "5",
    text: "Perfect! Let's meet at the usual spot at noon 🎉",
    type: "text",
    sent: false,
    timestamp: "10:38 AM",
  },
  {
    id: "6",
    text: "Can we meet tomorrow? 😊",
    type: "text",
    sent: false,
    timestamp: "10:42 AM",
  },
];

export const mockStatuses: StatusUpdate[] = [
  {
    id: "1",
    name: "Sophia Martinez",
    time: "2 min ago",
    count: 3,
    avatarColor: "#FF6B9D",
    initials: "SM",
  },
  {
    id: "2",
    name: "Liam Johnson",
    time: "15 min ago",
    count: 1,
    avatarColor: "#00B894",
    initials: "LJ",
  },
  {
    id: "3",
    name: "Emma Chen",
    time: "1 hour ago",
    count: 5,
    avatarColor: "#E17055",
    initials: "EC",
  },
  {
    id: "4",
    name: "Noah Williams",
    time: "3 hours ago",
    count: 2,
    avatarColor: "#0984E3",
    initials: "NW",
  },
  {
    id: "5",
    name: "Olivia Park",
    time: "Yesterday",
    count: 4,
    avatarColor: "#A29BFE",
    initials: "OP",
  },
];

export const mockCalls: CallRecord[] = [
  {
    id: "1",
    name: "Sophia Martinez",
    type: "video",
    direction: "incoming",
    datetime: "Today, 10:20 AM",
    avatarColor: "#FF6B9D",
    initials: "SM",
  },
  {
    id: "2",
    name: "Liam Johnson",
    type: "voice",
    direction: "outgoing",
    datetime: "Today, 9:05 AM",
    avatarColor: "#00B894",
    initials: "LJ",
  },
  {
    id: "3",
    name: "Noah Williams",
    type: "voice",
    direction: "missed",
    datetime: "Yesterday, 6:45 PM",
    avatarColor: "#0984E3",
    initials: "NW",
  },
  {
    id: "4",
    name: "Emma Chen",
    type: "video",
    direction: "outgoing",
    datetime: "Yesterday, 2:30 PM",
    avatarColor: "#E17055",
    initials: "EC",
  },
  {
    id: "5",
    name: "Olivia Park",
    type: "voice",
    direction: "incoming",
    datetime: "Mon, 11:00 AM",
    avatarColor: "#A29BFE",
    initials: "OP",
  },
  {
    id: "6",
    name: "Ethan Brown",
    type: "voice",
    direction: "missed",
    datetime: "Mon, 8:15 AM",
    avatarColor: "#FD79A8",
    initials: "EB",
  },
  {
    id: "7",
    name: "Sophia Martinez",
    type: "voice",
    direction: "outgoing",
    datetime: "Sun, 4:00 PM",
    avatarColor: "#FF6B9D",
    initials: "SM",
  },
  {
    id: "8",
    name: "Liam Johnson",
    type: "video",
    direction: "incoming",
    datetime: "Sun, 1:30 PM",
    avatarColor: "#00B894",
    initials: "LJ",
  },
];
