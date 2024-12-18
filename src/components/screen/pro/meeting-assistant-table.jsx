import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { DownArrow } from "../../../components/ui/svgs";

import { Button } from "../../ui/button";
import AssistantTable from "./assistant-table";

const MeetingAssistantTable = () => {
  const [selectedStatus, setSelectedStatus] = useState("Status");

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  return (
    <div className="bg-white rounded-2xl border">
      {/* heading */}
      <div className="flex items-center justify-between gap-4 py-4 px-6 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-inter">
          Button Complete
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
                Ready to Start
              </Button>
              <Button
                className="w-full bg-transparent hover:bg-gray-50 text-mountain-mist justify-normal"
                onClick={() => handleStatusChange("Cancelled")}
              >
                In Progress
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <AssistantTable />
    </div>
  );
};

export default MeetingAssistantTable;
