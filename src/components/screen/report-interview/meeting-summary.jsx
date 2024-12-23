import { meetingSummary } from "../../../data/meeting-summary.data";
import { QuestionIcon } from "../../ui/svgs";

const MeetingSummary = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-dm-sans text-cod-gray">
          Answers history
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
      <div className="">
        <ul className="p-3 space-y-3 bg-white">
          {meetingSummary.map((items) => (
            <li
              key={items.id}
              className="text-xs font-dm-sans text-[#111111] leading-[16.8px] rounded-lg border border-[#DCDCDC] p-3 flex gap-[2px]"
            >
             <span>{items.id}.</span>{items.meeting_details}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MeetingSummary;
