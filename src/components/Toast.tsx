import React from 'react';
import { useModal } from '../context/ModalContext';

export function Toast() {
  const { toastMessage } = useModal();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-[#0F766E] text-white py-3 px-4 text-center font-medium shadow-md animate-slide-down">
      {toastMessage}
    </div>
  );
}
