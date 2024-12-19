import { questionHistory } from "../../../data/question-history.data";
import { cn } from "../../../lib/utils";
import { InfoQuesIcon } from "../../ui/svgs";

const CommonQuestion = (inAction = false) => {
  return (
    <div
      className={cn(
        "bg-white space-y-4 h-[519px] rounded-2xl border border-border-bon-jour overflow-hidden",
        inAction && "h-[369px]"
      )}
    >
      {/* heading */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-inter">
          Common Question
        </h2>
        <button title="common question info">
          <InfoQuesIcon />
        </button>
      </div>
      {/* response */}
      {!inAction && (
        <div className="flex items-center justify-center h-[450px] rounded-lg">
          <div className="max-w-[262px] w-full text-[#7B7B7B] text-sm font-inter text-center">
            At WonderWorksAI, we provide simple and effective AI services to
            help you in your professional journey.
          </div>
        </div>
      )}
      {inAction && (
        <div className="h-[280px] overflow-y-auto px-4 scrollbar-hide space-y-3">
          {questionHistory.map((items) => (
            <div
              key={items.id}
              className="p-4   rounded-lg border border-[#DCDCDC] bg-white"
            >
              <p className="text-xs font-inter max-w-[451px] text-[#111111] leading-[16.8px]">
                {items.question}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommonQuestion;
