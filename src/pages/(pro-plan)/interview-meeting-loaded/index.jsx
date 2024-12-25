import { useNavigate } from "react-router-dom";
import CommonQuestion from "../../../components/screen/interview-session/common-question";
import LiveTranscription from "../../../components/screen/interview-session/live-transcription";
import SuggestedResponse from "../../../components/screen/interview-session/suggested-response";
import Tips from "../../../components/screen/interview-session/tips";
import InterviewNotes from "../../../components/screen/pro/interview-notes";
import { Button } from "../../../components/ui/button";
import { InfoQuesIcon } from "../../../components/ui/svgs";
import { routes } from "../../../constants/pathnames.constant";
import { subscription_plan_names } from "../../../constants/subscription.constant";
import { useSubscription } from "../../../context/subscriptions-context";

const InterviewMeetingLoaded = () => {
  const navigate = useNavigate();
  const { selectedPlan } = useSubscription();
  return (
    <div className="flex gap-6  w-full">
      <div className="flex-1 space-y-6">
        {/* video section */}
        <div className=" bg-white pb-4 space-y-4 max-h-[519px] rounded-2xl border border-border-bon-jour">
          {/* heading */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-cod-gray text-base font-semibold leading-[120%] font-dm-sans">
              Window Conference
            </h2>
            <p className="px-1.5 py-[2px] rounded-[5px] border border-[#FFD3CE] bg-[#FFFCFB] text-primary text-xs font-medium leading-[120%] font-dm-sans">
              00:00:00
            </p>
          </div>
          {/* video */}
          <div className="w-full px-4">
            <div className="h-[436px] bg-[#1E1E1E] rounded-lg flex items-center justify-center relative">
              <div className="max-w-[262px] space-y-5 text-center">
                <p className="text-[#7B7B7B] text-sm text-center  font-dm-sans">
                  At WonderWorksAI, we provide simple and effective{" "}
                </p>
                <Button
                  onClick={() => navigate(routes.interviewMeetingInAction)}
                  className="bg-primary-gradient hover:bg-hover-primary-gradient text-white px-6 py-2 rounded-lg border border-primary shadow-primary-shadow font-dm-sans"
                >
                  Connect
                </Button>
              </div>
              {/* tips slider */}
              <Tips />
            </div>
          </div>
        </div>

        {/* response & transcript */}
        <div className="grid grid-cols-2 gap-6">
          <SuggestedResponse />
          <LiveTranscription />
        </div>
      </div>
      <div className="max-w-[330px] w-full space-y-6">
        {/* question section */}
        <CommonQuestion />
        {/* notes section */}
        {selectedPlan === subscription_plan_names.smartInterviewHelper && (
          <InterviewNotes />
        )}{" "}
        {selectedPlan === subscription_plan_names.aiMeetingSupport && (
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
          </div>
        )}{" "}
        {selectedPlan === subscription_plan_names.bothPlan && (
          <InterviewNotes />
        )}
      </div>
    </div>
  );
};

export default InterviewMeetingLoaded;
