import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useAddResume } from "../../hooks/use-add-resume";
import Modal from "./modal";

const AddResumeModal = () => {
  const { isDialogOpen, closeDialog } = useAddResume();

  return (
    <Modal isDialogOpen={isDialogOpen} closeDialog={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl !text-center font-medium leading-[120%]">
          Add Resume
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>
            Add Resume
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

export default AddResumeModal;
