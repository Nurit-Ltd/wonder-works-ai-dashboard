import { useState } from "react";
import { cn } from "../../lib/utils";
import { UserSoundIcon } from "../ui/svgs";
// VideoCameraIcon

const Permissions = () => {
  const [audioEnabled, setAudioEnabled] = useState(false);
  // const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioLoading, setAudioLoading] = useState(false);
  // const [videoLoading, setVideoLoading] = useState(false);

  const toggleAudio = () => {
    setAudioLoading(true);
    setTimeout(() => {
      setAudioEnabled(!audioEnabled);
      setAudioLoading(false);
    }, 1500);
  };

  /*   const toggleVideo = () => {
    setVideoLoading(true);
    setTimeout(() => {
      setVideoEnabled(!videoEnabled);
      setVideoLoading(false);
    }, 1500);
  }; */

  return (
    <div className="mt-8 space-y-4">
      <div className="p-3 border border-[#EBEBEB] rounded-lg flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-[42px] h-[42px] bg-alabaster border border-[#d7d7d7] rounded-complete flex items-center justify-center p-3">
            <UserSoundIcon />
          </div>
          <div className="space-y-2 font-dm-sans">
            <h4 className="text-cod-gray text-base font-medium leading-[120%]">
              Audio
            </h4>
            <p className="text-[#878787] text-xs leading-[140%]">
              Your audio permission
            </p>
          </div>
        </div>
        <div>
          <button
            onClick={toggleAudio}
            className={cn(
              "py-2 px-4 rounded-lg bg-white border border-border-bon-jour text-[#9d9d9d] text-xs font-dm-sans leading-[120%]",
              audioLoading ? "bg-gray-50" : "shadow-primary-shadow",
              audioEnabled &&
                "bg-[#fff5ee] shadow-primary-shadow border-primary text-primary"
            )}
            disabled={audioLoading}
          >
            {audioLoading
              ? "Requesting..."
              : audioEnabled
              ? "Disabled"
              : "Enabled"}
          </button>
        </div>
      </div>

      {/*  <div className="p-3 border border-[#EBEBEB] rounded-lg flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-[42px] h-[42px] bg-alabaster border border-[#d7d7d7] rounded-complete flex items-center justify-center p-3">
            <VideoCameraIcon />
          </div>
          <div className="space-y-2 font-dm-sans">
            <h4 className="text-cod-gray text-base font-medium leading-[120%]">
              Video
            </h4>
            <p className="text-[#878787] text-xs leading-[140%]">
              Your video permission
            </p>
          </div>
        </div>
        <div>
          <button
            onClick={toggleVideo}
            className={cn(
              "py-2 px-4 rounded-lg bg-white border border-border-bon-jour text-[#9d9d9d] text-xs font-dm-sans leading-[120%]",
              videoLoading ? "bg-gray-50" : "shadow-primary-shadow",
              videoEnabled &&
                "bg-[#fff5ee] shadow-primary-shadow border-primary text-primary"
            )}
            disabled={videoLoading}
          >
            {videoLoading
              ? "Requesting..."
              : videoEnabled
              ? "Disabled"
              : "Enabled"}
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default Permissions;
