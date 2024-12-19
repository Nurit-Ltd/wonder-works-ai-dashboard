import IntegratedAccount from "../../../components/screen/pro/integrated-account";
import NameAndEmail from "../../../components/screen/pro/name-email";
import ProfileSettings from "../../../components/screen/pro/profile-setting";

const SettingPage = () => {
  return (
    <>
      <div>
        <h3 className="text-[28px] font-medium font-FoundersGrotesk text-[#111111]">
          Settings
        </h3>
        <div className="max-w-[920px] space-y-6">
          <ProfileSettings />
          <NameAndEmail />
          <IntegratedAccount />
        </div>
      </div>
    </>
  );
};

export default SettingPage;
