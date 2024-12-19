import { suggestedResponse } from "../../../data/suggested-response";
import { cn } from "../../../lib/utils";
import { InfoQuesIcon, LightBulbIcon } from "../../ui/svgs";

const SuggestedResponse = (inAction = false) => {
  return (
    <div
      className={cn(
        "bg-white space-y-4 h-[369px] rounded-2xl border border-border-bon-jour overflow-hidden",
        inAction && "h-[519px]"
      )}
    >
      {/* heading */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-inter">
          Suggested Response
        </h2>
        <button title="suggestion response info">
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
        <div className="h-[430px] overflow-y-auto px-4 pb-4 scrollbar-hide space-y-3">
          {suggestedResponse.map((items) => (
            <div
              key={items.id}
              className="p-4 flex items-center gap-2  rounded-lg border border-[#DCDCDC] bg-white"
            >
              <div className="flex items-center justify-center w-6 h-6 bg-[#FFEEEC] rounded p-1">
                <LightBulbIcon />
              </div>
              <p className="text-xs font-inter max-w-[451px] text-[#111111] leading-[16.8px] ">
                {items.question}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SuggestedResponse;
