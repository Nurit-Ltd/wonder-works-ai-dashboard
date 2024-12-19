import { useModalContext } from "../context/modal-context";

export const useDeleteResume = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["deleteResumeYou"] || false,
    openDialog: () => openModal("deleteResumeYou"),
    closeDialog: () => closeModal("deleteResumeYou"),
  };
};
