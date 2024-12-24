import { useModalContext } from "../context/modal-context";

export const useDeleteInterviewUpcoming = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["deleteInterviewUpcoming"] || false,
    openDeUpDialog: () => openModal("deleteInterviewUpcoming"),
    closeDialog: () => closeModal("deleteInterviewUpcoming"),
  };
};
