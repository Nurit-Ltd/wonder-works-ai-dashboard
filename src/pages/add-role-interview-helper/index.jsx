import { useNavigate } from "react-router-dom";
import { Input } from "../../components/ui/input";
import { LeftArrow } from "../../components/ui/svgs";
import { cn } from "../../lib/utils";

const AddRoleInterviewHelperPage = () => {
  const navigate = useNavigate();
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-cod-gray/30"
      )}
    >
      <div
        className={cn(
          "relative z-50 w-full max-w-[445px] rounded-2xl bg-white p-6 space-y-6 ",
          "duration-200 animate-zoom-in"
        )}
      >
        <div className="relative h-11 w-full flex items-center justify-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 absolute top-0 left-0 rounded-complete bg-alabaster border inline-block border-border-bon-jour"
          >
            <LeftArrow />
          </button>
          <h2 className="text-dark text-2xl font-font-medium leading-[120%] text-center">
            Complete your Role
          </h2>
        </div>
        <form
          action="#"
          className="w-full space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            placeholder="Position"
            type="text"
            name="position"
            className="bg-alabaster border border-alto rounded-lg"
          />{" "}
          <Input
            placeholder="Company"
            type="text"
            name="company"
            className="bg-alabaster border border-alto rounded-lg"
          />
          <textarea
            placeholder="Job Description"
            type="textarea"
            name="job-description"
            rows={4}
            className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
          />{" "}
          <textarea
            placeholder="Company Detail"
            type="textarea"
            name="company-detail"
            rows={4}
            className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
          />
          <button
            onClick={() => navigate(-1)}
            type="button"
            className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
          >
            Save
          </button>
        </form>
        <p className="text-center text-boulder font-dm-sans text-sm">
          You can view your role details in your profile after submitting this
          form.
        </p>
      </div>
    </div>
  );
};

export default AddRoleInterviewHelperPage;
