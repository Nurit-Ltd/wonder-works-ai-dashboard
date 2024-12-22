import { useModalContext } from "../context/modal-context";

export const useNotificationModal = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["notifications"] || false,
    openDialog: () => openModal("notifications"),
    closeDialog: () => closeModal("notifications"),
  };
};
