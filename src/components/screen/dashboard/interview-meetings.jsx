import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { ChatIcon, DownArrow } from "../../../components/ui/svgs";
import { useModalDialog } from "../../../hooks/use-modal-dialog";
import { Button } from "../../ui/button";

const InterviewMeetings = () => {
  const [selectedStatus, setSelectedStatus] = useState("Status");
  const { openDialog } = useModalDialog();

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  return (
    <div className="bg-white rounded-2xl border space-y-[84px] pb-[83px]">
      {/* heading */}
      <div className="flex items-center justify-between gap-4 py-4 px-6">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-inter">
          Interviews
        </h2>
        <div className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger className="bg-transparent hover:bg-transparent text-cod-gray inline-flex gap-2.5 items-center px-4 py-2 rounded-lg border">
              <span className="text-sm font-medium font-inter leading-4">
                {selectedStatus}
              </span>
              <span className="text-black">
                <DownArrow />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="!right-0 shadow-primary-shadow">
              <Button
                className="w-full bg-transparent hover:bg-gray-50 text-mountain-mist justify-normal"
                onClick={() => handleStatusChange("Status")}
              >
                All
              </Button>
              <Button
                className="w-full bg-transparent hover:bg-gray-50 text-mountain-mist justify-normal"
                onClick={() => handleStatusChange("Scheduled")}
              >
                Scheduled
              </Button>
              <Button
                className="w-full bg-transparent hover:bg-gray-50 text-mountain-mist justify-normal"
                onClick={() => handleStatusChange("Completed")}
              >
                Completed
              </Button>
              <Button
                className="w-full bg-transparent hover:bg-gray-50 text-mountain-mist justify-normal"
                onClick={() => handleStatusChange("Cancelled")}
              >
                Cancelled
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* pre upgrade plan showing this button */}
      <div className="space-y-5 max-w-[262px] mx-auto">
        <div className="w-[70px] h-[70px] rounded-complete bg-primary-light flex items-center justify-center mx-auto">
          <ChatIcon className="text-primary" />
        </div>
        <p className="text-center text-boulder text-sm font-inter">
          At WonderWorksAI, we provide simple and effective
        </p>
        <div className="text-center">
          <Button
            onClick={openDialog}
            className="border border-primary bg-primary-gradient text-white hover:bg-hover-primary-gradient !px-6 h-[30px] font-inter rounded-lg text-xs"
          >
            Upgrade Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewMeetings;
