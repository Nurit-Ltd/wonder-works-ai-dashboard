import {
  DropdownMenu,
  DropdownMenuTrigger
} from "../../../components/ui/dropdown-menu";

const HeadingAssistant = () => {
 

  return (
    <div className=" flex items-center justify-between gap-4">
      <h2 className="text-dark text-[28px] font-medium leading-[120%]">
        Meeting Asistant
      </h2>

      <div className="relative">
        <DropdownMenu>
          <DropdownMenuTrigger className="bg-primary-gradient hover:bg-hover-primary-gradient text-white inline-flex gap-2.5 items-center px-6 py-3 rounded-lg border border-primary shadow-primary-shadow">
            <span className="text-sm font-medium font-inter leading-4">
              Start Meeting Asistant
            </span>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default HeadingAssistant;
