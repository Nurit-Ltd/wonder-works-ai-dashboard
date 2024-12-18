import { useModalContext } from "../context/modal-context";

export const useSubscriptionModal = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["subscription"] || false,
    openDialog: () => openModal("subscription"),
    closeDialog: () => closeModal("subscription"),
  };
};
