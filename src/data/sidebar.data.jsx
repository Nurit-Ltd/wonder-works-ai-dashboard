import {
  ChatIcon,
  HomeIcon,
  MeetingIcon,
  SupportIcon,
} from "../components/ui/svgs";
import { routes } from "../constants/pathnames.constant";

export const profileItems = [
  { to: routes.role, label: "Your Role" },
  { to: routes.resume, label: "Your Resume" },
  { to: routes.settings, label: "Settings" },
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
