import HeadingInterview from "../../../components/screen/pro/heading-inter-helper";
import MeetingHelperTable from "../../../components/screen/pro/meeting-helper-table";
import SmartInterviewHelperTable from "../../../components/screen/pro/smart-interview-helper";
import { subscription_plan_names } from "../../../config/subscription.config";
import { useSubscription } from "../../../context/subscriptions-context";
const InterviewHelperPage = () => {
  const { selectedPlan } = useSubscription();
  return (
    <>
      <HeadingInterview />

      <section className="py-6">
        <section className="py-6">
          {selectedPlan === subscription_plan_names.smartInterviewHelper && (
            <SmartInterviewHelperTable />
          )}

          {selectedPlan === subscription_plan_names.bothPlan && (
            <div>Both plans</div>
          )}
          {selectedPlan === subscription_plan_names.aiMeetingSupport && (
            <MeetingHelperTable />
          )}
        </section>
      </section>
    </>
  );
};

export default InterviewHelperPage;
