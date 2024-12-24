import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import {
  ChatIcon,
  CrownIcon,
  DownArrow,
  MeetingSystemIcon,
} from "../../../components/ui/svgs";
import { subscription_plan_names } from "../../../constants/subscription.constant";
import { useSubscription } from "../../../context/subscriptions-context";
import { useAiPoweredMeetingSupport } from "../../../hooks/use-ai-powered-meeting-support";
import { useSetupInterviewHelper } from "../../../hooks/use-setup-interview-helper";
import { useSubscriptionModal } from "../../../hooks/use-subscription-modal";
import AiPoweredMeetingSupport from "../../shared/ai-powered-meeting-support";
import SetupInterviewHelper from "../../shared/setup-interview-helper";

const Heading = () => {
  const { openDialog } = useSetupInterviewHelper();
  const { openDialog: openAIMeetingDialog } = useAiPoweredMeetingSupport();
  const { openDialog: openSubscriptionDialog } = useSubscriptionModal();
  const { selectedPlan } = useSubscription();
  const user = { name: "James Harden" };

  const isMeetingSupportSubscribed =
    selectedPlan === subscription_plan_names.aiMeetingSupport ||
    selectedPlan === subscription_plan_names.bothPlan;
  const isInterviewHelperSubscribed =
    selectedPlan === subscription_plan_names.smartInterviewHelper ||
    selectedPlan === subscription_plan_names.bothPlan;

  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-dark text-[28px] font-medium leading-[120%]">
        Hello, {user?.name || "Guest"}
      </h2>

      <div className="relative">
        <DropdownMenu>
          <DropdownMenuTrigger className="bg-primary-gradient hover:bg-hover-primary-gradient text-white inline-flex gap-2.5 items-center px-6 py-3 rounded-lg border border-primary shadow-primary-shadow">
            <span className="text-sm font-medium font-dm-sans leading-4">
              Start Services
            </span>
            <DownArrow />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="!right-0 w-[305px] p-2 rounded-lg border border-[#D7D7D7] shadow-primary-shadow space-y-2">
            <Button
              onClick={
                !isMeetingSupportSubscribed
                  ? openSubscriptionDialog
                  : openAIMeetingDialog
              }
              className={`w-full border-none text-dark text-xs flex items-center justify-between ${
                isMeetingSupportSubscribed ? "" : "cursor-pointer"
              }`}
              variant="outline"
            >
              <span className="inline-flex items-center gap-2">
                <MeetingSystemIcon className="-mt-1" />
                AI-Powered Meeting Support
              </span>
              {!isMeetingSupportSubscribed && (
                <span className="rounded-md border border-primary inline-flex gap-1 items-center justify-between shadow-primary-shadow px-2 py-1 gradient-bg text-xs uppercase font-dm-sans">
                  <CrownIcon />
                  Pro
                </span>
              )}
            </Button>
            <Button
              onClick={
                !isInterviewHelperSubscribed
                  ? openSubscriptionDialog
                  : openDialog
              }
              className={`w-full border-none text-dark text-xs flex items-center justify-between ${
                isInterviewHelperSubscribed ? "" : "cursor-pointer"
              }`}
              variant="outline"
            >
              <span className="inline-flex items-center gap-2">
                <ChatIcon className="-mt-1" />
                Smart Interview Helper
              </span>
              {!isInterviewHelperSubscribed && (
                <span className="rounded-md border border-primary inline-flex gap-1 items-center justify-between shadow-primary-shadow px-2 py-1 gradient-bg text-xs uppercase font-dm-sans">
                  <CrownIcon />
                  Pro
                </span>
              )}
            </Button>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Setup Interview Helper */}
      <SetupInterviewHelper />
      <AiPoweredMeetingSupport />
    </div>
  );
};

export default Heading;
