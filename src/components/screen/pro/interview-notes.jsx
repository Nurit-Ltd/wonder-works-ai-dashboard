import { InfoQuesIcon } from "../../ui/svgs";

const InterviewNotes = () => {
  return (
    <div className="bg-white space-y-4 h-[369px] rounded-2xl border border-border-bon-jour overflow-hidden">
      {/* heading */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-dm-sans">
          Notes
        </h2>
        <button title="notes info">
          <InfoQuesIcon />
        </button>
      </div>
      {/* response */}
      <div className="text-center">
        <textarea
          className="w-[298px] border h-[286px] resize-none py-4 px-3 text-[#7B7B7B] placeholder:text-[#a1a1a1] text-sm font-dm-sans bg-alabaster border-[#d7d7d7] rounded-lg outline-none"
          placeholder="add notes here..."
        />
      </div>
    </div>
  );
};

export default InterviewNotes;
