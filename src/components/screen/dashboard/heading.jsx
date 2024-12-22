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
import { useReportHelper } from "../../../hooks/use-report-helper";
import { useSetupInterviewHelper } from "../../../hooks/use-setup-interview-helper";
import ReportHelper from "../../shared/report-helper";
import SetupInterviewHelper from "../../shared/setup-interview-helper";

const Heading = () => {
  const { openDialog } = useSetupInterviewHelper();
  const { openDialog: openAIMeetingDialog } = useReportHelper();
  const user = { name: "James Harden" };

  return (
    <div className=" flex items-center justify-between gap-4">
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
              onClick={openAIMeetingDialog}
              className="w-full border-none text-dark text-xs flex items-center justify-between"
              variant="outline"
            >
              <span className="inline-flex items-center gap-2">
                <MeetingSystemIcon className="-mt-1" />
                AI-Powered Meeting Support
              </span>
              <span className="rounded-md border border-primary inline-flex gap-1 items-center justify-between shadow-primary-shadow px-2 py-1 gradient-bg text-xs">
                <CrownIcon />
                Pro
              </span>
            </Button>{" "}
            <Button
              onClick={openDialog}
              className="w-full border-none text-dark text-xs flex items-center justify-between"
              variant="outline"
            >
              <span className="inline-flex items-center gap-2">
                <ChatIcon className="-mt-1" />
                Smart Interview Helper
              </span>
              <span className="rounded-md border border-primary inline-flex gap-1 items-center justify-between shadow-primary-shadow px-2 py-1 gradient-bg text-xs">
                <CrownIcon />
                Pro
              </span>
            </Button>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Setup Interview Helper */}
      <SetupInterviewHelper />
      <ReportHelper />
    </div>
  );
};

export default Heading;
