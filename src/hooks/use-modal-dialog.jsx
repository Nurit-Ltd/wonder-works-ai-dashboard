import { useModalContext } from "../context/modal-context";

export const useModalDialog = () => {
  const { isDialogOpen, openDialog, closeDialog } = useModalContext();
  return { isDialogOpen, openDialog, closeDialog };
};
