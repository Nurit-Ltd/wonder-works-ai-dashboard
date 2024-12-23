import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { DownArrow } from "../../../components/ui/svgs";
import { Button } from "../../ui/button";
import HeadingInterview from "./heading-inter-helper";
import SmartHelperTableComplete from "./smart-helper-table-complete";
import SmartHelperTableUpcoming from "./smart-helper-table-upcoming";

const SmartInterviewHelperTable = () => {
  const [selectedStatus, setSelectedStatus] = useState("Status");
  const [activeTab, setActiveTab] = useState("upcoming");
  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  return (
    <div>
      <HeadingInterview />
      <div className="py-6">
        <div className="bg-white rounded-2xl border">
          {/* heading */}
          <div className="flex items-center justify-between gap-4 py-4 px-6 border-b">
            <div className="w-[195px] h-[39px] bg-wild-sand border border-[#F3F3F3] rounded-xl flex items-center p-1">
              <button
                className={`w-1/2 h-[30px] rounded-lg flex font-dm-sans items-center justify-center text-xs font-medium  ${
                  activeTab === "upcoming"
                    ? "bg-[#FAFAFA] border border-[#CECECE] pt-[1px]"
                    : "bg-transparent pt-[1px]"
                }`}
                onClick={() => setActiveTab("upcoming")}
              >
                Upcoming
              </button>
              <button
                className={`w-1/2 h-[30px] font-dm-sans text-xs font-medium rounded-lg flex items-center justify-center ${
                  activeTab === "completed"
                    ? "bg-[#FAFAFA] border border-[#CECECE] pt-[1px]"
                    : "bg-transparent pt-[1px]"
                }`}
                onClick={() => setActiveTab("completed")}
              >
                Completed
              </button>
            </div>
            <div className="relative">
              <DropdownMenu>
                <DropdownMenuTrigger className="bg-transparent hover:bg-transparent text-cod-gray inline-flex gap-2.5 items-center px-4 py-2 rounded-lg border">
                  <span className="text-sm font-medium font-dm-sans leading-4">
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
          {/* Tab Content  */}
          <div>
            {activeTab === "upcoming" && <SmartHelperTableUpcoming />}
            {activeTab === "completed" && <SmartHelperTableComplete />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartInterviewHelperTable;
