import { useModalContext } from "../context/modal-context";

export const useReportHelper = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["reportHelper"] || false,
    openDialog: () => openModal("reportHelper"),
    closeDialog: () => closeModal("reportHelper"),
  };
};
