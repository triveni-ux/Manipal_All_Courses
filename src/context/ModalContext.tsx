import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FormContext } from '../utils/sheets';

interface ModalContextType {
  isOpen: boolean;
  formContext: FormContext | null;
  openModal: (context: FormContext) => void;
  closeModal: () => void;
  showToast: (message: string) => void;
  toastMessage: string | null;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formContext, setFormContext] = useState<FormContext | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openModal = (context: FormContext) => {
    setFormContext(context);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setFormContext(null);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <ModalContext.Provider value={{ isOpen, formContext, openModal, closeModal, showToast, toastMessage }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
