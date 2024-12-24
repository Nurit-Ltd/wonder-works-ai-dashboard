import { useSetupInterviewHelper } from "../../../hooks/use-setup-interview-helper";

const HeadingInterview = () => {
  const { openDialog } = useSetupInterviewHelper();

  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-dark text-[28px] font-medium leading-[120%]">
        Interview Helper
      </h2>

      <div className="relative">
        <button
          onClick={openDialog}
          title="Action"
          className="bg-primary-gradient hover:bg-hover-primary-gradient text-white inline-flex gap-2.5 items-center px-6 py-3 rounded-lg border border-primary shadow-primary-shadow"
        >
          <span className="text-sm font-medium font-dm-sans leading-4">
            Start Interview Helper
          </span>
        </button>
      </div>
    </div>
  );
};

export default HeadingInterview;
