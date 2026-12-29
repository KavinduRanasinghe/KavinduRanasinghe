import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function ImageLightbox({ src, alt, onClose }) {
  useEffect(() => {
    if (!src) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Zoomed image'}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close zoomed image"
        onClick={onClose}
      >
        <X size={22} />
      </button>
      <img
        className="lightbox-image"
        src={src}
        alt={alt || 'Zoomed image'}
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  );
}
