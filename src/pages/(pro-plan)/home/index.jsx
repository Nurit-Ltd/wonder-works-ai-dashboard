import Heading from "../../../components/screen/dashboard/heading";
import InterviewMeetings from "../../../components/screen/dashboard/interview-meetings";
import InterViewProcessSliderText from "../../../components/screen/dashboard/interview-slider-text";
import Notification from "../../../components/screen/dashboard/notification";
import MeetingAssistantTable from "../../../components/screen/pro/meeting-assistant-table";
import { subscription_plan_names } from "../../../constants/subscription.constant";
import { useSubscription } from "../../../context/subscriptions-context";

const DashboardMainPro = () => {
  const { selectedPlan } = useSubscription();
  return (
    <>
      {/* dashboard header part */}
      <Heading />

      {/* slider and notification */}
      <section className="py-6">
        <div className="lg:flex gap-6">
          <div className="w-full flex-1">
            <InterViewProcessSliderText />
          </div>
          <div className="hidden lg:block max-w-[330px] w-full">
            <Notification />
          </div>
        </div>
      </section>
      {/* interview meetings */}
      <section className="py-6">
        {selectedPlan === subscription_plan_names.smartInterviewHelper && (
          <InterviewMeetings />
        )}
        {selectedPlan === subscription_plan_names.aiMeetingSupport && (
          <MeetingAssistantTable />
        )}
        {selectedPlan === subscription_plan_names.bothPlan && (
          <InterviewMeetings />
        )}
      </section>
    </>
  );
};

export default DashboardMainPro;
