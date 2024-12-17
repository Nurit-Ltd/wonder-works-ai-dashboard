/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

export const useModalContext = () => {
  return useContext(ModalContext);
};

export const ModalProvider = ({ children }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => setIsDialogOpen(false);

  return (
    <ModalContext.Provider value={{ isDialogOpen, openDialog, closeDialog }}>
      {children}
    </ModalContext.Provider>
  );
};
