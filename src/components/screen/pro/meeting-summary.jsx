import { InfoQuesIcon } from "../../ui/svgs";

const MeetingSummary = () => {
  return (
    <div className="bg-white space-y-4 h-[369px] rounded-2xl border border-border-bon-jour overflow-hidden">
      {/* heading */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-dm-sans">
          Meeting Summary
        </h2>
        <button title="meeting summary info">
          <InfoQuesIcon />
        </button>
      </div>
      {/* response */}
      <div className="text-center space-y-3">
        <div className="w-[298px] h-[286px] resize-none py-4 px-3 text-dark text-xs font-dm-sans">
          <p>
            WonderWorksAI, we provide simple and effective AI services to help
            you in your professional journey. At WonderWorksAI, we provide
            simple and effective AI services to help you in your professional
            journey
          </p>
          <p>
            WonderWorksAI, we provide simple and effective AI services to help
            you in your professional journey. At WonderWorksAI, we provide
            simple and effective AI services to help you in your professional
            journey
          </p>
        </div>
      </div>
    </div>
  );
};

export default MeetingSummary;
