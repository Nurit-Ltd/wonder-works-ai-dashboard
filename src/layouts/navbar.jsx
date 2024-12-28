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
import { routes } from "../constants/pathnames.constant";

const menuItems = [
  { label: "Settings", path: routes.settings },
  { label: "Logout", path: routes.signup },
];

const user = { email: "info@wonderworks.ai" };

const Navbar = () => {
  return (
    <div className="bg-white py-3.2 border-b border-border-bon-jour">
      <div className="container_fluid !px-8 flex items-center justify-between">
        <div>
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
                {user?.email || "info@wonderworks.ai"}
              </span>
              <span className="text-black">
                <DownArrow />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {menuItems?.slice(0, 1).map((item, index) => (
                <DropdownMenuItem
                  key={index}
                  to={item.path}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem
                className="inline-flex items-center gap-2.5 !text-danger"
                to={menuItems[1].path}
              >
                <img
                  src="/sign-out.svg"
                  alt="sign-out"
                />{" "}
                {menuItems[1].label}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
