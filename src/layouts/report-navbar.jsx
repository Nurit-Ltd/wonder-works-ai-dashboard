import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { DownArrow, UserIcon } from "../components/ui/svgs";

const menuItems = [
  { label: "Profile", path: "/profile" },
  { label: "Billing", path: "/billing" },
  { label: "Team", path: "/team" },
  { label: "Logout", path: "/sign-up" },
];

const user = { name: "James Harden" };

const ReportNavbar = () => {
  return (
    <div className="bg-white py-3.2 border-b border-border-bon-jour">
      <div className="container_fluid !px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button>back</button>
          <Link
            to="/"
            className="inline-block text-black text-lg font-semibold leading-none"
          >
            WonderWorksAI
          </Link>
        </div>

        <div className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger className="bg-transparent hover:bg-transparent text-cod-gray inline-flex gap-2.5 items-center px-4">
              <span className="p-2 rounded-complete border border-border-bon-jour">
                <UserIcon />
              </span>
              <span className="text-sm font-medium font-inter leading-4">
                {user?.name || "Guest"}
              </span>
              <span className="text-black">
                <DownArrow />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {menuItems?.map((item, index) => (
                <DropdownMenuItem key={index} to={item.path}>
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default ReportNavbar;
