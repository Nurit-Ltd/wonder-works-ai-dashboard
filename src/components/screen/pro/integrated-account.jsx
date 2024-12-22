import { GoogleIcon } from "../../ui/svgs";

const IntegratedAccount = () => {
  return (
    <div className="w-full p-6 bg-white border rounded-2xl space-y-6">
      <h4 className="text-base font-semibold text-cod-gray font-dm-sans">
        Integrated Account
      </h4>
      <div className="py-3 pl-3 pr-6 bg-white border rounded-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-[60px] h-[60px] rounded-full bg-alabaster border border-alto flex items-center justify-center">
            <GoogleIcon />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium font-dm-sans text-cod-gray">
              Google Account
            </p>
            <p className="text-xs font-medium font-dm-sans text-[#8F8F8F]">
              Jamesh@gmail.com
            </p>
          </div>
        </div>
        <button className="w-[95px] h-[30px] bg-[#ECFDF3] rounded-lg border border-[#32D583] flex items-center justify-center cancel-shadow text-xs text-[#027A48] font-dm-sans">
          Connected
        </button>
      </div>
    </div>
  );
};

export default IntegratedAccount;
