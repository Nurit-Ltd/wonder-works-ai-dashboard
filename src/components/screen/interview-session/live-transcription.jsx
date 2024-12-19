import { transHistory } from "../../../data/trans-history.data";
import { InfoQuesIcon } from "../../ui/svgs";

const LiveTranscription = (inAction = false) => {
  return (
    <div className="bg-white space-y-4 h-[369px] rounded-2xl border border-border-bon-jour overflow-hidden">
      {/* heading */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-inter">
          Live Transcription
        </h2>
        <button title="live transcription info">
          <InfoQuesIcon />
        </button>
      </div>
      {/* response */}
      {!inAction && (
        <div className="flex items-center justify-center h-[301px] rounded-lg">
          <div className="max-w-[359px] w-full text-[#7B7B7B] text-sm font-inter text-center">
            At WonderWorksAI, we provide simple and effective AI services to
            help you in your professional journey.
          </div>
        </div>
      )}
      {inAction && (
        <div className="h-[280px] overflow-y-auto px-4 pb-4 scrollbar-hide space-y-3">
          {transHistory.map((items) => (
            <div
              key={items.id}
              className="p-4 flex items-end gap-4 rounded-lg border border-[#DCDCDC] bg-white"
            >
              <p className="text-xs font-medium font-inter text-[#FA8A7B]">
                {items.time}
              </p>
              <p className="text-xs font-inter flex-1 text-[#111111] leading-[16.8px]">
                {items.des}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LiveTranscription;
