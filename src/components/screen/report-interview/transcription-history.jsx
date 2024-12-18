import { QuestionIcon } from "../../ui/svgs";

const TranscriptionsHistory = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-inter text-cod-gray">
          Transcription History
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
    </div>
  );
};

export default TranscriptionsHistory;
