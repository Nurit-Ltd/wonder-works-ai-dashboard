import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import sign_up_img from "../../assets/images/auth/login.svg";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { LeftArrow } from "../../components/ui/svgs";
import { cn } from "../../lib/utils";
const SingUpPage = () => {
  const [isActive, setIsActive] = useState("/sign-up");
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname !== isActive) {
    setIsActive(location.pathname);
  }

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
                  WonderWorksAI
                </h2>
                <p className="text-boulder font-dm-sans text-base">
                  At WonderWorksAI, we provide simple and effective AI services
                  to help you in your professional journey.
                </p>
              </div>
              <div className="w-full p-2 rounded-xl border border-border-wild-sand bg-wild-sand flex items-center">
                <Button
                  onClick={() => navigate("/sign-up")}
                  className={cn(
                    "w-full bg-transparent hover:bg-transparent py-3 px-4 text-dark",
                    isActive === "/sign-up" &&
                      "bg-alabaster rounded-lg border border-border-iron"
                  )}
                >
                  Sign up
                </Button>
                <Button
                  onClick={() => navigate("/login")}
                  className={cn(
                    "w-full bg-transparent hover:bg-transparent py-3 px-4 text-dark",
                    isActive === "/login" &&
                      "bg-alabaster rounded-lg border border-border-iron"
                  )}
                >
                  Login
                </Button>
              </div>
              <form
                action="#"
                className="w-full space-y-6"
              >
                <Input
                  placeholder="Email"
                  type="email"
                  className="bg-alabaster border border-alto rounded-lg"
                />
                <Input
                  placeholder="Company"
                  type="text"
                  className="bg-alabaster border border-alto rounded-lg"
                />
                <div className="relative">
                  <Input
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    className="bg-alabaster border border-alto rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)} // Toggle state
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="text-base" />
                    ) : (
                      <Eye className="text-base" />
                    )}
                  </button>
                </div>
                <div className="text-end">
                  <Link
                    to="/login"
                    className="text-cod-gray font-medium text-sm font-dm-sans leading-4 inline-block hover:text-primary duration-300 transition-all ease-in-out"
                  >
                    Already have an account?
                  </Link>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                >
                  Sign up
                </Button>
              </form>
              <div className="flex items-center justify-between w-full gap-3">
                <div className="w-[165px] h-[1px] rounded-[20px] bg-[#E7E7E7]" />
                <p className="text-[#A1A1A1] w-[84px] font-dm-sans text-sm leading-4">
                  Or login with
                </p>
                <div className="w-[165px] h-[1px] rounded-[20px] bg-[#E7E7E7]" />
              </div>
              <div className="flex items-center justify-center gap-4 w-full">
                <Link
                  to={"/"}
                  className="w-full py-4 px-3 bg-alabaster border border-alto rounded-lg inline-flex items-center justify-center"
                >
                  <img
                    src="/google.svg"
                    alt="google"
                  />
                </Link>{" "}
                <Link
                  to={"/"}
                  className="w-full py-4 px-3 bg-alabaster border border-alto rounded-lg inline-flex items-center justify-center"
                >
                  <img
                    src="/facebook.svg"
                    alt="google"
                  />
                </Link>{" "}
                <Link
                  to={"/"}
                  className="w-full py-4 px-3 bg-alabaster border border-alto rounded-lg inline-flex items-center justify-center"
                >
                  <img
                    src="/linkedin.svg"
                    alt="google"
                  />
                </Link>
              </div>
            </div>
          </div>
          <div className="h-[896px] rounded-2xl border hidden xl:block">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={sign_up_img}
              alt="sign-up"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingUpPage;
