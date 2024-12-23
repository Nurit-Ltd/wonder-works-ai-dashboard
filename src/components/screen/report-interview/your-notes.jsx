import copyIcon from "../../../assets/images/copy-icon.svg";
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
          <div className="space-y-4">
            <p className="text-sm font-medium font-inter text-[#111111]">
              WonderWorksAI, we provide simple and effective AI services to help
              you in your professional journey.
            </p>
            <p className="text-sm font-medium font-inter text-[#111111]">
              At WonderWorksAI, we provide simple and effective AI services to
              help you in your professional journey
            </p>
            <p className="text-sm font-medium font-inter text-[#111111]">
              WonderWorksAI, we provide simple and effective AI services to help
              you in your professional journey
            </p>
          </div>
          <div className="flex items-center justify-end">
            <button>
              <img src={copyIcon} alt="copyIcon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourNotes;
