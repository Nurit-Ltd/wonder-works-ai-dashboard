import { useModalContext } from "../context/modal-context";

export const useDeleteRole = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["deleteRoleYou"] || false,
    openDeDialog: () => openModal("deleteRoleYou"),
    closeDialog: () => closeModal("deleteRoleYou"),
  };
};
