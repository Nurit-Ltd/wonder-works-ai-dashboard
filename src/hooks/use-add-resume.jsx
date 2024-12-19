import { useModalContext } from "../context/modal-context";

export const useAddResume = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["addResumeYou"] || false,
    openDialog: () => openModal("addResumeYou"),
    closeDialog: () => closeModal("addResumeYou"),
  };
};
