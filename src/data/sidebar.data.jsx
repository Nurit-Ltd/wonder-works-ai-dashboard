import { FileUser, Settings, UserCheckIcon } from "lucide-react";
import {
  ChatIcon,
  HomeIcon,
  MeetingIcon,
  SupportIcon,
} from "../components/ui/svgs";
import { routes } from "../config/pathnames.config";

export const profileItems = [
  { to: routes.role, icon: UserCheckIcon, label: "Your Role" },
  { to: routes.resume, icon: FileUser, label: "Your Resume" },
  { to: routes.settings, icon: Settings, label: "Settings" },
];

export const sidebarItems = [
  { to: routes.home, icon: HomeIcon, label: "Home" },
  {
    to: routes.meetingAssistant,
    icon: MeetingIcon,
    label: "Meeting Assistant",
    badge: "/crown.svg",
  },
  {
    to: routes.interviewHelper,
    icon: ChatIcon,
    label: "Interview Helper",
    badge: "/crown.svg",
  },
  { to: routes.support, icon: SupportIcon, label: "Support" },
];
