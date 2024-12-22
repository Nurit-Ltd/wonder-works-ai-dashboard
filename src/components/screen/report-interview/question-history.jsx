import { questionHistory } from "../../../data/question-history.data";
import { QuestionIcon } from "../../ui/svgs";

const QuestionsHistory = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl h-full">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-dm-sans text-cod-gray">
          Question history
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
      <div className="p-4 space-y-3">
        {questionHistory.map((items) => (
          <div
            key={items.id}
            className="p-3  rounded-lg border border-[#DCDCDC] bg-white"
          >
            <p className="text-xs font-dm-sans text-[#111111] leading-[16.8px]">
              {items.id} .{items.question}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsHistory;
