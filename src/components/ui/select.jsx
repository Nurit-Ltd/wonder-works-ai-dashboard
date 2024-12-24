import { ChevronDown, Plus } from "lucide-react"; // Import Lucide icons
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../../constants/pathnames.constant";
import { Input } from "./input";

const Select = ({ options = [], onChange, value, placeholder }) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(value);
  const navigate = useNavigate();

  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (option) => {
    setSelectedOption(option);
    setSearch(option.name); // Update search input with the selected option's name
    onChange(option); // Trigger onChange when an option is selected
    setIsOpen(false); // Close the dropdown after selecting
  };

  const handleBlur = () => {
    setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  const handleFocus = () => {
    setIsOpen(true);
    setSearch("");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".custom-select")) {
        handleBlur();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative custom-select">
      {/* Trigger input field */}
      <div
        className="flex items-center justify-between cursor-pointer relative"
        // onClick={() => setIsOpen(!isOpen)}
      >
        <Input
          type="text"
          value={search} // Bind input value to the search state
          onChange={(e) => setSearch(e.target.value)} // Update search state while typing
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full border border-gray-300 rounded-md p-4 focus:outline-none font-dm-sans bg-alabaster"
        />
        {/* Lucide ChevronDown icon */}
        <ChevronDown
          className={`transition-all duration-300 transform absolute right-2 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          style={{ fontSize: "1.3rem", color: "#888" }}
        />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 w-full mt-1 border border-gray-200 rounded-md bg-white shadow-lg z-20 font-dm-sans">
          <div className="max-h-60 overflow-auto">
            {/* Filtered options */}
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.id}
                  className="cursor-pointer px-3 py-2 flex items-center hover:bg-gray-200"
                  onClick={() => handleSelect(option)}
                >
                  <span
                    className={`mr-2 ${
                      selectedOption?.id === option.id
                        ? "text-primary"
                        : "text-gray-500"
                    }`}
                  >
                    {option.name}
                  </span>
                </div>
              ))
            ) : (
              <div className="bg-alabaster rounded-lg py-4 px-3 flex items-center justify-between gap-2">
                <h5 className="text-primary text-sm font-medium leading-[120%] font-dm-sans">
                  Add New Role
                </h5>
                <button
                  onClick={() => navigate(routes.addRoleInterviewHelper)}
                  className="text-primary"
                >
                  <Plus size={17} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Select;
