import { InfoQuesIcon } from "../../ui/svgs";

const SuggestedResponse = () => {
  return (
    <div className="bg-white space-y-4 h-[369px] rounded-2xl border border-border-bon-jour overflow-hidden">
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
      <div className="flex items-center justify-center h-[301px] rounded-lg">
        <div className="max-w-[359px] w-full text-[#7B7B7B] text-sm font-inter text-center">
          At WonderWorksAI, we provide simple and effective AI services to help
          you in your professional journey.
        </div>
      </div>
    </div>
  );
};

export default SuggestedResponse;
