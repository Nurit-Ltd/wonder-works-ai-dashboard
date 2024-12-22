import { useChangeProfile } from "../../../hooks/use-change-profile";
import ChangeProfileModal from "../../shared/change-profile";
import { UserProfileIcon } from "../../ui/svgs";

const ProfileSettings = () => {
  const { openDialog } = useChangeProfile();
  return (
    <div className="w-full py-4 pl-4 pr-6 bg-white border rounded-2xl flex items-center justify-between">
      <div className="flex items-center gap-3.5">
        <div className="w-[60px] h-[60px] rounded-full bg-alabaster border border-alto flex items-center justify-center">
          <UserProfileIcon />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium font-dm-sans text-cod-gray">
            Profile Picture
          </p>
          <p className="text-xs font-medium font-dm-sans text-[#8F8F8F]">
            JPG, PNG max 2 mb
          </p>
        </div>
      </div>
      <button
        onClick={openDialog}
        className="justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient font-dm-sans text-white h-[30px] w-[116px] py-2 rounded-lg text-xs"
      >
        Change profile
      </button>
      <ChangeProfileModal />
    </div>
  );
};

export default ProfileSettings;
