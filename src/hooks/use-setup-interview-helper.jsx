import { useModalContext } from "../context/modal-context";

export const useSetupInterviewHelper = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["interviewHelper"] || false,
    openDialog: () => openModal("interviewHelper"),
    closeDialog: () => closeModal("interviewHelper"),
  };
};
