import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useAddRole } from "../../hooks/use-add-role";
import Modal from "./modal";

const AddRoleModal = () => {
  const { isDialogOpen, closeDialog } = useAddRole();

  return (
    <Modal isDialogOpen={isDialogOpen} closeDialog={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Setup Interview Helper
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>add Role</div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </Modal>
  );
};

export default AddRoleModal;
