import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { ChatIcon, DownArrow } from "../../../components/ui/svgs";
import { subscription_plan_names } from "../../../constants/subscription.constant";
import { useSubscription } from "../../../context/subscriptions-context";
import { useSubscriptionModal } from "../../../hooks/use-subscription-modal";
import { cn } from "../../../lib/utils";
import { Button } from "../../ui/button";
import InterviewMeetingsTable from "../pro/interview-meeting-table";

const InterviewMeetings = () => {
  const [selectedStatus, setSelectedStatus] = useState("Status");
  const { openDialog } = useSubscriptionModal();
  const { selectedPlan } = useSubscription();

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border space-y-[84px] pb-[83px]",
        selectedPlan === subscription_plan_names.smartInterviewHelper &&
          "space-y-0 pb-0"
      )}
    >
      {/* heading */}
      <div
        className={cn(
          "flex items-center justify-between gap-4 py-4 px-6",
          selectedPlan === subscription_plan_names.smartInterviewHelper &&
            "border-b"
        )}
      >
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-dm-sans">
          Interviews
        </h2>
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

      {/* pre upgrade plan showing this button */}
      {selectedPlan === "" && (
        <div className="space-y-5 max-w-[262px] mx-auto">
          <div className="w-[70px] h-[70px] rounded-complete bg-primary-light flex items-center justify-center mx-auto">
            <ChatIcon className="text-primary" />
          </div>
          <p className="text-center text-boulder text-sm font-dm-sans">
            At WonderWorksAI, we provide simple and effective
          </p>
          <div className="text-center">
            <Button
              onClick={openDialog}
              className="border border-primary bg-primary-gradient text-white hover:bg-hover-primary-gradient !px-6 h-[30px] font-dm-sans rounded-lg text-xs"
            >
              Upgrade Now
            </Button>
          </div>
        </div>
      )}

      {/* interviews meetings lists */}
      {selectedPlan === subscription_plan_names.smartInterviewHelper && (
        <InterviewMeetingsTable />
      )}
    </div>
  );
};

export default InterviewMeetings;
