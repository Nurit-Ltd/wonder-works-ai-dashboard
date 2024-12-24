import { useAiPoweredMeetingSupport } from "../../../hooks/use-ai-powered-meeting-support";
import AiPoweredMeetingSupport from "../../shared/ai-powered-meeting-support";

const HeadingMeetingAssistant = () => {
  const { openDialog } = useAiPoweredMeetingSupport();
  return (
    <div className=" flex items-center justify-between gap-4">
      <h2 className="text-dark text-[28px] font-medium leading-[120%]">
        Meeting Asistant
      </h2>

      <div className="relative">
        <button
          title="Action"
          onClick={openDialog}
          className="bg-primary-gradient hover:bg-hover-primary-gradient text-white inline-flex gap-2.5 items-center px-6 py-3 rounded-lg border border-primary shadow-primary-shadow"
        >
          <span className="text-sm font-medium font-dm-sans leading-4">
            Start Meeting Asistant
          </span>
        </button>
      </div>
      <AiPoweredMeetingSupport />
    </div>
  );
};

export default HeadingMeetingAssistant;
