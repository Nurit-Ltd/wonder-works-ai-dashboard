import { Link, useNavigate } from "react-router-dom";
import role_selection_img from "../../assets/images/auth/select-role.svg";
import { Input } from "../../components/ui/input";
import { LeftArrow } from "../../components/ui/svgs";

/* const options = [
  { id: 1, name: "Developer" },
  { id: 2, name: "Designer" },
  { id: 3, name: "Product Manager" },
  { id: 4, name: "QA Engineer" },
]; */

const RoleSelectionPage = () => {
  // const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-alabaster">
      <div className="p-16">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-3 relative flex items-center justify-center bg-white">
            <button
              onClick={() => navigate(-1)}
              className="p-3 absolute top-3 left-3 rounded-complete bg-alabaster border inline-block border-border-bon-jour"
            >
              <LeftArrow />
            </button>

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
                {/*  <Select
                  options={options}
                  value={selectedOption}
                  onChange={setSelectedOption}
                /> */}
                <Input
                  placeholder="What is your role:"
                  type="text"
                  className="bg-alabaster border border-alto rounded-lg"
                />{" "}
                <Link
                  to={"/upload-resume"}
                  type="submit"
                  className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                >
                  Next
                </Link>
              </form>
            </div>
          </div>
          <div className="h-[896px] rounded-2xl border hidden xl:block">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={role_selection_img}
              alt="sign-up"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionPage;
