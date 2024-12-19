import HeadingYourResume from "../../../components/screen/pro/heading-your-resume";
import YourResumeTable from "../../../components/screen/pro/your-resume-table";

const YourResumePage = () => {
  return (
    <>
      <HeadingYourResume />
      <div className="bg-white rounded-2xl border my-8">
        <YourResumeTable />
      </div>
    </>
  );
};

export default YourResumePage;
