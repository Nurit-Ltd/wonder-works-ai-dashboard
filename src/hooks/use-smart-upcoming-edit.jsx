import { useModalContext } from "../context/modal-context";

export const useSmartInterviewEdit = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["smartInterviewEdit"] || false,
    openDialog: () => openModal("smartInterviewEdit"),
    closeDialog: () => closeModal("smartInterviewEdit"),
  };
};
