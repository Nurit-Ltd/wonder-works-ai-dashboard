import { transHistory } from "../../../data/trans-history.data";
import { QuestionIcon } from "../../ui/svgs";

const TranscriptionsHistory = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-dm-sans text-cod-gray">
          Transcription History
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
      <div className="p-4 space-y-3">
        {transHistory.map((items) => (
          <div
            key={items.id}
            className="p-3 flex items-end gap-4 rounded-lg border border-[#DCDCDC] bg-white"
          >
            <p className="text-xs font-medium font-dm-sans text-[#FA8A7B]">
              {items.time}
            </p>
            <p className="text-xs font-dm-sans text-[#111111] leading-[16.8px]">
              {items.des}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranscriptionsHistory;
