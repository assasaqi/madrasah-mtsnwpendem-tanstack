import { useEffect, useRef } from 'react';

// Mengelola siklus buka/tutup <dialog> modal native beserta fallback light-dismiss lintas browser
export default function useNativeDialogModal(dialogRef, open, onClose, { disabled = false } = {}) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }

    return undefined;
  }, [dialogRef, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleCancel = (event) => {
      event.preventDefault();
      if (!disabled) onCloseRef.current?.();
    };
    dialog.addEventListener('cancel', handleCancel);

    // Fallback light-dismiss untuk browser yang belum mendukung atribut closedby
    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('cancel', handleCancel);
    }

    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event) => {
      pressedOutside = !disabled && event.target === dialog && isOutside(event);
    };
    const handlePointerUp = (event) => {
      if (!disabled && pressedOutside && event.target === dialog && isOutside(event)) {
        onCloseRef.current?.();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [dialogRef, disabled]);
}
