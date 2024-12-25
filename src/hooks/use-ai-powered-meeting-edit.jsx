import { useModalContext } from "../context/modal-context";

export const useAiPoweredMeetingSupportEdit = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["aiPoweredMeetingSupportEdit"] || false,
    openDialog: () => openModal("aiPoweredMeetingSupportEdit"),
    closeDialog: () => closeModal("aiPoweredMeetingSupportEdit"),
  };
};
