import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { DownArrow, LeftArrowIcon, UserIcon } from "../components/ui/svgs";

const menuItems = [
  { label: "Profile", path: "/profile" },
  { label: "Billing", path: "/billing" },
  { label: "Team", path: "/team" },
  { label: "Logout", path: "/sign-up" },
];

const user = { name: "James Harden" };

const ReportNavbar = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white h-[62px] py-3.2 border-b border-border-bon-jour">
      <div className="container_fluid !px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-[87px] h-[34px] rounded-lg flex items-center justify-center gap-2 bg-alabaster border border-alto"
          >
            <LeftArrowIcon />
            <span className="text-xs font-medium font-dm-sans text-[#111111]">
              Back
            </span>
          </button>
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
              <span className="text-sm font-medium font-dm-sans leading-4">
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
                <DropdownMenuItem
                  key={index}
                  to={item.path}
                >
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
