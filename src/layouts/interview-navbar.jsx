import { Link } from "react-router-dom";
import EndSessionModal from "../components/shared/end-session-modal";
import SessionSettingsModal from "../components/shared/session-settings-modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  DownArrow,
  HomeIcon,
  MicrophoneIcon,
  SettingIcon,
  VideoIcon,
} from "../components/ui/svgs";
import { useEndSession } from "../hooks/use-end-session";
import { useInterviewSessionSettings } from "../hooks/use-interview-session-settings";

const microphones = [
  { label: "Default Device Audio", path: "#" },
  { label: "RealTech High Definition Audio", path: "#" },
];

const videos = [
  { label: "Default Device Camera", path: "#" },
  { label: "OBS High Definition Camera", path: "#" },
];

const InterviewNavbar = () => {
  const { openDialog } = useInterviewSessionSettings();
  const { openDialog: openEndSession } = useEndSession();

  return (
    <div className="bg-white py-3.2 border-b border-border-bon-jour fixed top-0 max-w-[1920px] w-full z-50">
      <div className="container_fluid !px-8 flex items-center justify-between">
        <div>
          <Link
            to="/"
            className="inline-flex text-dark items-center gap-2 text-xs font-medium leading-none font-dm-sans px-4 py-2 border border-[#D7D7D7] rounded-lg bg-alabaster hover:bg-white duration-300 transition-all ease-in-out"
          >
            <HomeIcon />
            Home
          </Link>
        </div>{" "}
        <div>
          <Link
            to="/"
            className="inline-block text-black text-lg font-semibold leading-none"
          >
            WonderWorksAI
          </Link>
        </div>
        <div className="relative flex items-center gap-2.5">
          <DropdownMenu>
            <DropdownMenuTrigger className="bg-transparent hover:bg-transparent text-cod-gray inline-flex gap-2.5 items-center pr-2.5 border rounded-full">
              <span className="p-2 text-white rounded-complete border border-primary bg-primary-gradient">
                <MicrophoneIcon />
              </span>

              <span className="text-black">
                <DownArrow />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="!right-0 w-[305px] p-2 rounded-lg border border-[#D7D7D7] shadow-primary-shadow space-y-1">
              <DropdownMenuLabel>Your Microphone</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {microphones?.map((item, index) => (
                <DropdownMenuItem
                  key={index}
                  to={item.path}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>{" "}
          <DropdownMenu>
            <DropdownMenuTrigger className="bg-transparent hover:bg-transparent text-cod-gray inline-flex gap-2.5 items-center pr-2.5 border rounded-full">
              <span className="p-2 text-white rounded-complete border border-primary bg-primary-gradient">
                <VideoIcon />
              </span>

              <span className="text-black">
                <DownArrow />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="!right-0 w-[305px] p-2 rounded-lg border border-[#D7D7D7] shadow-primary-shadow space-y-1">
              <DropdownMenuLabel>Your Camera</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {videos?.map((item, index) => (
                <DropdownMenuItem
                  key={index}
                  to={item.path}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex items-center gap-6">
            <button
              onClick={openDialog}
              className="p-2 rounded-complete border border-border-bon-jour"
            >
              <SettingIcon />
            </button>
            <button
              onClick={openEndSession}
              className="py-2 font-dm-sans px-6 rounded-lg border border-[#D92D20] text-white bg-danger shadow-primary-shadow"
            >
              End Session
            </button>
          </div>
        </div>
      </div>
      <SessionSettingsModal />
      <EndSessionModal />
    </div>
  );
};

export default InterviewNavbar;
