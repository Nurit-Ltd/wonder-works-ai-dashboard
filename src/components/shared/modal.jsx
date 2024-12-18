import { AlertDialog } from "../../components/ui/alert-dialog";

const Modal = ({ children, isDialogOpen, closeDialog }) => {
  return (
    <AlertDialog
      isOpen={isDialogOpen}
      onClose={closeDialog}
    >
      {children}
    </AlertDialog>
  );
};

export default Modal;

