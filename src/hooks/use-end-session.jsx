import { useModalContext } from "../context/modal-context";

export const useEndSession = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["endSession"] || false,
    openDialog: () => openModal("endSession"),
    closeDialog: () => closeModal("endSession"),
  };
};
