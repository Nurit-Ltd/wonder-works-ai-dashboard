import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useDeleteInterviewUpcoming } from "../../hooks/use-delete-interview-upcoming";
import Modal from "./modal";

const DeleteInterviewUpcomingModal = () => {
  const { isDialogOpen, closeDialog } = useDeleteInterviewUpcoming();

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Delete Interview
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-[28px] leading-[33.6px] font-medium font-foundersGroteskMedium text-[#111111] text-center">
                  Are you sure want to delete interview schedule?
                </h3>
                <p className="text-base leading-5 text-center text-[#7B7B7B] max-w-[310px] mx-auto font-inter">
                  At WonderWorksAI, we provide simple and effective AI services
                  to help you in your professional journey.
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

export default DeleteInterviewUpcomingModal;
