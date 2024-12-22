import { Link, useNavigate } from "react-router-dom";
import fill_manually_img from "../../assets/images/auth/create-role.svg";
import { Input } from "../../components/ui/input";
import { LeftArrow } from "../../components/ui/svgs";

const FillManuallyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-alabaster">
      <div className="p-16">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-3 relative flex items-center justify-center bg-white">
            <div>
              <button
                onClick={() => navigate(-1)}
                className="p-3 absolute top-3 left-3 rounded-complete bg-alabaster border inline-block border-border-bon-jour"
              >
                <LeftArrow />
              </button>{" "}
              <button
                onClick={() => navigate("/")}
                className="py-3 font-dm-sans px-8 rounded-lg absolute top-3 right-3 bg-alabaster border inline-block border-border-bon-jour text-dark"
              >
                Skip Steps
              </button>
            </div>

            <div className="flex flex-col items-center gap-[51px] w-full xl:w-[438px] mt-12 lg:mt-0">
              <div className="text-center">
                <h2 className="text-black  text-2xl font-semibold">
                  Select Your Role
                </h2>
                <p className="text-boulder font-dm-sans text-base">
                  At WonderWorksAI, we provide simple and effective AI services
                  to help you in your professional journey.
                </p>
              </div>

              <form
                action="#"
                className="w-full space-y-6"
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
                  rows={3}
                  className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                />{" "}
                <textarea
                  placeholder="Company Detail"
                  type="textarea"
                  name="company-detail"
                  rows={3}
                  className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                />
                <Link
                  to={"/"}
                  type="submit"
                  className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                >
                  Save
                </Link>
              </form>
            </div>
          </div>
          <div className="h-[896px] rounded-2xl border hidden xl:block">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={fill_manually_img}
              alt="sign-up"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FillManuallyPage;
