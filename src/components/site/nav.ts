import { CalendarDays, Handshake, Home, MessagesSquare, Medal, Trophy } from "lucide-react";

export const NAV_ITEMS = [
  { hash: "top", label: "Home", icon: Home },
  { hash: "results", label: "Results", icon: Trophy },
  { hash: "rankings", label: "Rankings", icon: Medal },
  { hash: "feed", label: "Feed", icon: MessagesSquare },
  { hash: "events", label: "Events", icon: CalendarDays },
  { hash: "recruitment", label: "Join", icon: Handshake },
] as const;
