import { useModalContext } from "../context/modal-context";

export const useChangeProfile = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["changeProfile"] || false,
    openDialog: () => openModal("changeProfile"),
    closeDialog: () => closeModal("changeProfile"),
  };
};
