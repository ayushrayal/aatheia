import { useEffect, useRef } from 'react';
import { holdSmoothScroll } from '../../hooks/useSmoothScroll';

export interface EnlargedPicture {
  src: string;
  alt: string;
}

/** A guide page at full size, in a native dialog. */
export function EnlargedPage({ picture, onClose }: { picture: EnlargedPicture | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !picture) return;
    dialog.showModal();
    dialog.scrollTop = 0;
    holdSmoothScroll(true);
    return () => {
      dialog.close();
      holdSmoothScroll(false);
    };
  }, [picture]);

  return (
    <dialog
      ref={ref}
      aria-label="Guide page, enlarged"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" onClick={onClose}>
        Close
      </button>
      {picture && <img src={picture.src} alt={picture.alt} />}
    </dialog>
  );
}
