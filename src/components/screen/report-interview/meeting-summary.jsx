import { meetingSummary } from "../../../data/meeting-summary.data";
import { QuestionIcon } from "../../ui/svgs";

const MeetingSummary = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-dm-sans text-cod-gray">
          Meeting Summary
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
      <div className="p-4 space-y-4">
        {meetingSummary.map((items) => (
          <div key={items.id}>
            <p className="text-xs font-dm-sans text-[#111111] leading-[16.8px]">
              {items.meeting_details}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeetingSummary;
