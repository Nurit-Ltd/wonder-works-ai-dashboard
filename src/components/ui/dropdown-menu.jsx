import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

// Context to manage dropdown state
const DropdownMenuContext = createContext();

const DropdownMenu = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <DropdownMenuContext.Provider value={{ isOpen, toggleMenu, closeMenu }}>
      <div className="flex items-center relative">{children}</div>
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = ({ children, className = "" }) => {
  const { toggleMenu } = useContext(DropdownMenuContext);

  return (
    <button
      onClick={toggleMenu}
      className={cn("", className)}
    >
      {children}
    </button>
  );
};

const DropdownMenuContent = ({ children, className = "" }) => {
  const { isOpen, closeMenu, toggleMenu } = useContext(DropdownMenuContext);

  return (
    isOpen && (
      <div
        onClick={toggleMenu}
        className={`absolute top-full right-4 mt-2 w-44 bg-white border  rounded-md shadow-lg z-50 ${className}`}
        onMouseLeave={closeMenu} // Optional: Close on mouse leave
      >
        {children}
      </div>
    )
  );
};

const DropdownMenuLabel = ({ children, className = "" }) => {
  return (
    <div className={`px-4 py-2 text-sm text-gray-700 font-medium ${className}`}>
      {children}
    </div>
  );
};

const DropdownMenuItem = ({ children, to = "#", className = "" }) => {
  return (
    <Link
      to={to}
      className={`inline-block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 focus:outline-none ${className}`}
    >
      {children}
    </Link>
  );
};

const DropdownMenuSeparator = ({ className = "" }) => {
  return <div className={`border-t my-1 ${className}`}></div>;
};

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
};
