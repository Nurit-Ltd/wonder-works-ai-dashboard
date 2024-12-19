import { useModalContext } from "../context/modal-context";

export const useInterviewSessionSettings = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["sessionSettings"] || false,
    openDialog: () => openModal("sessionSettings"),
    closeDialog: () => closeModal("sessionSettings"),
  };
};
