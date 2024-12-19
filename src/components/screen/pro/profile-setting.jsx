import { UserProfileIcon } from "../../ui/svgs";

const ProfileSettings = () => {
  return (
    <div className="w-full py-4 pl-4 pr-6 bg-white border rounded-2xl flex items-center justify-between">
      <div className="flex items-center gap-3.5">
        <div className="w-[60px] h-[60px] rounded-full bg-alabaster border border-alto flex items-center justify-center">
          <UserProfileIcon />
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
