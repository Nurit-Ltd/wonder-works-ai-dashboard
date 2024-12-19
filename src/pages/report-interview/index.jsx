import MeetingSummary from "../../components/screen/report-interview/meeting-summary";
import QuestionsHistory from "../../components/screen/report-interview/question-history";
import TranscriptionsHistory from "../../components/screen/report-interview/transcription-history";
import ReportNavbar from "../../layouts/report-navbar";

const ReportReview = () => {
  return (
    <div className="bg-alabaster">
      <header className="fixed top-0 max-w-[1920px] w-full z-50">
        <ReportNavbar />
      </header>
      <section className="pt-24 lg:pt-[62px] min-h-screen">
        <div className="py-6 px-8  grid grid-cols-12 gap-6">
          <div className="col-span-5">
            <TranscriptionsHistory />
          </div>
          <div className="col-span-4">
            <QuestionsHistory />
          </div>
          <div className="col-span-3">
            <MeetingSummary />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReportReview;
