/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

// Modal Context
const ModalContext = createContext();

export const useModalContext = () => {
  return useContext(ModalContext);
};

// Modal Provider for all modals
export const ModalProvider = ({ children }) => {
  // Store modal states in an object
  const [modals, setModals] = useState({});

  const openModal = (modalName) => {
    setModals((prev) => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName) => {
    setModals((prev) => ({ ...prev, [modalName]: false }));
  };

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};
