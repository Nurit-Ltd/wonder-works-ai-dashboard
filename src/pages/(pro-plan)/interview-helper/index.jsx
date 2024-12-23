import HeadingInterview from "../../../components/screen/pro/heading-inter-helper";
import MeetingHelperTable from "../../../components/screen/pro/meeting-helper-table";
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
            <div>Smart Interview</div>
          )}

          {selectedPlan === subscription_plan_names.bothPlan && (
            <div>Both plan</div>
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
