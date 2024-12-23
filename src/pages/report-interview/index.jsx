import MeetingSummary from "../../components/screen/report-interview/meeting-summary";
import QuestionsHistory from "../../components/screen/report-interview/question-history";
import TranscriptionsHistory from "../../components/screen/report-interview/transcription-history";
import YourNotes from "../../components/screen/report-interview/your-notes";
import ReportNavbar from "../../layouts/report-navbar";

const ReportReview = () => {
  return (
    <div className="bg-alabaster">
      <header className="fixed top-0 max-w-[1920px] w-full z-50">
        <ReportNavbar />
      </header>
      <section className="pt-24 lg:pt-[62px] !h-[calc(100vh-62px)]">
        <div className="py-6 px-8  grid grid-cols-6 gap-6">
          <div className="col-span-2">
            <TranscriptionsHistory />
          </div>
          <div className="col-span-2">
            <QuestionsHistory />
          </div>
          <div className="col-span-2 space-y-5">
            <MeetingSummary />
            <YourNotes />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReportReview;
