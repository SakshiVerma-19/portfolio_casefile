import { useEffect } from 'react';
import StackedPages from './StackedPages';

export default function StackedPagesModal({
  isOpen,
  currentPageIndex,
  flipDirection,
  flipNonce,
  allDeclassified,
  onClose,
  onPrevPage,
  onNextPage,
  onOpenExhibit,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Case File Stacked Pages"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-40 bg-dark-surface/85 backdrop-blur-sm flex items-start md:items-center justify-center p-gutter-sm sm:p-gutter-md overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl my-auto animate-folder-reveal">
        <StackedPages
          currentPageIndex={currentPageIndex}
          flipDirection={flipDirection}
          flipNonce={flipNonce}
          allDeclassified={allDeclassified}
          onBackToBoard={onClose}
          onPrevPage={onPrevPage}
          onNextPage={onNextPage}
          onOpenExhibit={onOpenExhibit}
        />
      </div>
    </div>
  );
}
