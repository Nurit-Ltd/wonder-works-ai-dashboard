import { useModalContext } from "../context/modal-context";

export const useDeleteAiPoweredMeeting = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["deleteAiPoweredMeeting"] || false,
    openDeUpDialog: () => openModal("deleteAiPoweredMeeting"),
    closeDialog: () => closeModal("deleteAiPoweredMeeting"),
  };
};
