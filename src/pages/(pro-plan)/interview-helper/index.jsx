import MeetingHelperTable from "../../../components/screen/pro/meeting-helper-table";
import SmartInterviewHelperTable from "../../../components/screen/pro/smart-interview-helper";
import { subscription_plan_names } from "../../../constants/subscription.constant";
import { useSubscription } from "../../../context/subscriptions-context";
const InterviewHelperPage = () => {
  const { selectedPlan } = useSubscription();
  return (
    <>
      <section>
        {selectedPlan === subscription_plan_names.smartInterviewHelper && (
          <SmartInterviewHelperTable />
        )}

        {selectedPlan === subscription_plan_names.bothPlan && (
          <SmartInterviewHelperTable />
        )}
        {selectedPlan === subscription_plan_names.aiMeetingSupport && (
          <MeetingHelperTable />
        )}
      </section>
    </>
  );
};

export default InterviewHelperPage;
