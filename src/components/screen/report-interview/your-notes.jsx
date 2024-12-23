import { QuestionIcon } from "../../ui/svgs";

const YourNotes = () => {
  return (
    <div className="border border-[#EBEBEB] bg-white rounded-2xl">
      <div className="p-4 border-b border-[#EBEBEB] flex items-center justify-between">
        <p className="text-base font-semibold font-dm-sans text-cod-gray">
          Your Notes
        </p>
        <button>
          <QuestionIcon />
        </button>
      </div>
      <div className="p-4">
        <div className="p-4 bg-[#FAFAFA] rounded-lg border border-[#D7D7D7] min-h-[286px] flex flex-col justify-between">
          <div>

          </div>
          <div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourNotes;
