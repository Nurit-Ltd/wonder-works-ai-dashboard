import { useState } from "react";
import userPic from "../../assets/images/user-pic.png";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useChangeProfile } from "../../hooks/use-change-profile";
import Modal from "./modal";

const ChangeProfileModal = () => {
  const { isDialogOpen, closeDialog } = useChangeProfile();
  const [scale, setScale] = useState(100); // Initial scale (100%)

  const handleRangeChange = (e) => {
    setScale(e.target.value);
  };

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl !text-center font-medium leading-[120%]">
            Change Profile
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-[30px]">
              <div className="w-full flex items-center justify-center flex-col">
                <div className="w-[180px] h-[180px] rounded-full border border-black overflow-hidden flex items-center justify-center">
                  <img
                    src={userPic}
                    alt="userPic"
                    className="rounded-full w-full h-full object-cover"
                    style={{ transform: `scale(${scale / 100})` }}
                  />
                </div>
                <input
                  type="range"
                  min="50"
                  max="150"
                  value={scale}
                  onChange={handleRangeChange}
                  className="mt-7 w-[60%] h-1 bg-gray-300 rounded-lg cursor-pointer appearance-none"
                  style={{
                    WebkitAppearance: "none",
                    appearance: "none",
                  }}
                />
              </div>
              <button
                onClick={closeDialog}
                type="button"
                className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient font-dm-sans text-white py-3 px-8 rounded-lg"
              >
                Save
              </button>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </Modal>
  );
};

export default ChangeProfileModal;
