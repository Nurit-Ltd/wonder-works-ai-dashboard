import HeadingAssistant from "../../../components/screen/pro/heading-assistant";
import MeetingAssistantTable from "../../../components/screen/pro/meeting-assistant-table";

const MeetingAssistantPage = () => {
  return (
    <>
      <HeadingAssistant />
      <section className="py-6">
        <MeetingAssistantTable />
      </section>
    </>
  );
};

export default MeetingAssistantPage;
