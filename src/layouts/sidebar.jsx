import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  ChatIcon,
  DownArrow,
  HomeIcon,
  MeetingIcon,
  SupportIcon,
  UserIcon,
} from "../components/ui/svgs";

const SidebarItem = ({ to, icon: Icon, label, badge }) => (
  <li>
    <Link
      to={to}
      className="inline-flex gap-1 items-center justify-between p-3 border rounded-lg w-full"
    >
      <div className="inline-flex gap-2.5 items-center">
        <Icon className="text-black" />
        <span className="text-xs font-medium text-dark">{label}</span>
      </div>
      {badge && (
        <img
          src={badge}
          alt="badge"
        />
      )}
    </Link>
  </li>
);

const DropdownMenu = ({ isOpen, items }) => (
  <ul
    className={`space-y-3 px-3 pb-3 transition-all duration-300 overflow-hidden ${
      isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    {items.map((item, index) => (
      <SidebarItem
        key={index}
        {...item}
      />
    ))}
  </ul>
);

const Sidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);

  const handleDropdownToggle = () => setOpenDropdown((prev) => !prev);

  const dropdownItems = [
    { to: "/profile", icon: HomeIcon, label: "User Profile" },
    { to: "/profile/settings", icon: HomeIcon, label: "Settings" },
  ];

  const sidebarItems = [
    { to: "/", icon: HomeIcon, label: "Home" },
    {
      to: "/meeting-assistant",
      icon: MeetingIcon,
      label: "Meeting Assistant",
      badge: "/crown.svg",
    },
    {
      to: "/interview-helper",
      icon: ChatIcon,
      label: "Interview Helper",
      badge: "/crown.svg",
    },
    { to: "/support", icon: SupportIcon, label: "Support" },
  ];

  return (
    <aside className="fixed top-0 w-[236px] px-6 pb-6 pt-24 border-r h-screen overflow-hidden hidden xl:block">
      <ul className="space-y-3 font-inter h-[45%] overflow-y-scroll scrollbar-hide">
        {sidebarItems.slice(0, 3).map((item, index) => (
          <SidebarItem
            key={index}
            {...item}
          />
        ))}

        <li className="border rounded-lg w-full flex flex-col gap-1.5">
          <Button
            onClick={handleDropdownToggle}
            variant="outline"
            className="inline-flex gap-1 border-none p-3 h-auto w-full items-center hover:bg-transparent justify-between"
          >
            <div className="inline-flex gap-2.5 items-center">
              <UserIcon className="text-black" />
              <span className="text-xs font-medium text-dark">Profile</span>
            </div>
            <DownArrow
              className={`transform transition-transform duration-300 ${
                openDropdown ? "rotate-180" : "rotate-0"
              }`}
            />
          </Button>
          {openDropdown && (
            <DropdownMenu
              isOpen={openDropdown}
              items={dropdownItems}
            />
          )}
        </li>

        {sidebarItems.slice(3, sidebarItems.length).map((item, index) => (
          <SidebarItem
            key={index}
            {...item}
          />
        ))}
      </ul>
      <div className="border rounded-2xl max-w-[188px] max-h-[341px] h-full fixed bottom-6 right-6 left-6"></div>
    </aside>
  );
};

export default Sidebar;
