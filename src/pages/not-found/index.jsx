import { useNavigate } from "react-router-dom";
import { LeftArrow } from "../../components/ui/svgs";
import { routes } from "../../constants/pathnames.constant";

const ErrorPage = () => {
  const navigate = useNavigate();
  return (
    <div className="shadow-primary-shadow px-10 w-full h-screen flex items-center flex-col justify-center py-20 bg-primary">
      <img
        src="https://i.ibb.co/LvLq6d3/Group-29.png"
        alt="illustration"
        className="w-full lg:w-[400px]"
      />
      <p className="text-[#fff] text-[1.2rem] w-full lg:w-[55%] text-center">
        Oops it seems you follow back link
      </p>

      <button
        onClick={() => navigate(routes.home)}
        className="py-3 px-6 sm:px-8 font-dm-sans text-sm rounded-full bg-white hover:bg-primary-gradient text-black hover:text-white mt-4 flex items-center gap-[10px] transition-all duration-500 ease-in-out border"
      >
        <LeftArrow /> Back to home
      </button>
    </div>
  );
};

export default ErrorPage;
