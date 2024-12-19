import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useEditRole } from "../../hooks/use-edit-role";
import Modal from "./modal";

const EditRoleModal = () => {
  const { isDialogOpen, closeDialog } = useEditRole();

  return (
    <Modal isDialogOpen={isDialogOpen} closeDialog={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Setup Interview Helper
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>useEditRole</div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </Modal>
  );
};

export default EditRoleModal;
