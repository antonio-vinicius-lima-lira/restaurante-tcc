import React, { useEffect } from 'react';

import Portal from './Portal';
import { Overlay, Dialog, CloseButton } from './styles';

const Modal = ({ children, open, onClose, label }) => {
  useEffect(() => {
    if (!open) return undefined;

    function onEsc(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onEsc);

    return () => {
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Portal>
      <Overlay onClick={onClose}>
        <Dialog
          role="dialog"
          aria-modal="true"
          aria-label={label}
          onClick={(event) => event.stopPropagation()}>
          <CloseButton type="button" onClick={onClose} aria-label="Fechar">
            ×
          </CloseButton>
          {children}
        </Dialog>
      </Overlay>
    </Portal>
  );
};

export default Modal;
