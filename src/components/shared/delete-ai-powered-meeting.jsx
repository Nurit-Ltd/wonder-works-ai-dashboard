import { useDeleteAiPoweredMeeting } from "../../hooks/use-delete-ai-powered-meeting";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";

import Modal from "./modal";

const DeleteAiPoweredMeetingModal = () => {
  const { isDialogOpen, closeDialog } = useDeleteAiPoweredMeeting();

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Delete
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-[28px] leading-[33.6px] font-medium font-foundersGroteskMedium text-[#111111] text-center">
                  Are you sure want to delete your AI-powered meeting?
                </h3>
                <p className="text-base leading-5 text-center text-[#7B7B7B] max-w-[310px] mx-auto">
                  After you delete the meeting you the service will be stopped.
                </p>
              </div>
              <div className="w-full flex items-center gap-4">
                <button
                  onClick={closeDialog}
                  className="w-full h-[41px] rounded-lg flex items-center justify-center border border-[#DEDEDE] cancel-shadow bg-white text-sm text-[#111111] font-dm-sans"
                >
                  Cancel
                </button>
                <button
                  onClick={closeDialog}
                  className="w-full h-[41px] rounded-lg flex items-center justify-center border border-[#F97066] cancel-shadow bg-[#F04438] text-sm text-white font-dm-sans"
                >
                  Delete Now
                </button>
              </div>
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

export default DeleteAiPoweredMeetingModal;
