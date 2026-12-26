import { useState } from 'react';
import DeskStage from './components/DeskStage';
import EvidenceModal from './components/EvidenceModal';
import StackedPagesModal from './components/StackedPagesModal';
import { TAB_ORDER } from './data/dossierData';

export default function App() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [activeModalPageIndex, setActiveModalPageIndex] = useState(null);
  const [flipDirection, setFlipDirection] = useState('next');
  const [flipNonce, setFlipNonce] = useState(0);
  const [allDeclassified, setAllDeclassified] = useState(false);
  const [activeExhibitKey, setActiveExhibitKey] = useState(null);

  const openBook = () => {
    setIsBookOpen(true);
  };

  const closeBook = () => {
    setActiveModalPageIndex(null);
    setIsBookOpen(false);
  };

  const openCasePage = (tabId) => {
    const idx = TAB_ORDER.indexOf(tabId);
    const nextIdx = idx >= 0 ? idx : 0;
    if (activeModalPageIndex !== null && nextIdx !== activeModalPageIndex) {
      setFlipDirection(nextIdx < activeModalPageIndex ? 'prev' : 'next');
      setFlipNonce((n) => n + 1);
    } else {
      setFlipDirection('next');
      setFlipNonce((n) => n + 1);
    }
    setActiveModalPageIndex(nextIdx);
  };

  const nextPage = () => {
    setActiveModalPageIndex((prev) =>
      prev === null ? 0 : (prev + 1) % TAB_ORDER.length
    );
    setFlipDirection('next');
    setFlipNonce((n) => n + 1);
  };

  const prevPage = () => {
    setActiveModalPageIndex((prev) =>
      prev === null ? 0 : (prev - 1 + TAB_ORDER.length) % TAB_ORDER.length
    );
    setFlipDirection('prev');
    setFlipNonce((n) => n + 1);
  };

  return (
    <>
      <DeskStage
        isBookOpen={isBookOpen}
        activePageIndex={activeModalPageIndex}
        allDeclassified={allDeclassified}
        onOpenBook={openBook}
        onCloseBook={closeBook}
        onOpenPage={openCasePage}
        onDeclassifyAll={() => setAllDeclassified(true)}
      />

      <StackedPagesModal
        isOpen={activeModalPageIndex !== null}
        currentPageIndex={activeModalPageIndex ?? 0}
        flipDirection={flipDirection}
        flipNonce={flipNonce}
        allDeclassified={allDeclassified}
        onClose={() => setActiveModalPageIndex(null)}
        onPrevPage={prevPage}
        onNextPage={nextPage}
        onOpenExhibit={(key) => setActiveExhibitKey(key)}
      />

      <EvidenceModal
        exhibitKey={activeExhibitKey}
        onClose={() => setActiveExhibitKey(null)}
      />
    </>
  );
}
