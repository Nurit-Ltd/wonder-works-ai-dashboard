import { useModalContext } from "../context/modal-context";

export const useAiPoweredMeetingSupport = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["aiPoweredMeetingSupport"] || false,
    openDialog: () => openModal("aiPoweredMeetingSupport"),
    closeDialog: () => closeModal("aiPoweredMeetingSupport"),
  };
};
