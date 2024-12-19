import { useModalContext } from "../context/modal-context";

export const useEditRole = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["editRoleYou"] || false,
    openDialog: () => openModal("editRoleYou"),
    closeDialog: () => closeModal("editRoleYou"),
  };
};
