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
        </div>
      </div>
    </>
  );
};

export default SettingPage;
