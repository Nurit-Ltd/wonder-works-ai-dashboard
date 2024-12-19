import { useModalContext } from "../context/modal-context";

export const useAddRole = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["addRoleYou"] || false,
    openDialog: () => openModal("addRoleYou"),
    closeDialog: () => closeModal("addRoleYou"),
  };
};
