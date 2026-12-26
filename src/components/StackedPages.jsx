import { CASE_TITLES, TAB_ORDER } from '../data/dossierData';
import AcademicPanel from './panels/AcademicPanel';
import EvidencePanel from './panels/EvidencePanel';
import FieldPanel from './panels/FieldPanel';
import LeadsPanel from './panels/LeadsPanel';
import ProfilePanel from './panels/ProfilePanel';
import SkillsPanel from './panels/SkillsPanel';
import UnclassifiedPanel from './panels/UnclassifiedPanel';

export default function StackedPages({
  currentPageIndex,
  flipDirection,
  flipNonce,
  allDeclassified,
  onBackToBoard,
  onPrevPage,
  onNextPage,
  onOpenExhibit,
}) {
  const activeId = TAB_ORDER[currentPageIndex] || 'profile';
  const pageNum = String(currentPageIndex + 1).padStart(2, '0');
  const flipClass =
    flipDirection === 'prev' ? 'animate-flip-prev' : 'animate-flip-next';

  const renderPanel = () => {
    switch (activeId) {
      case 'profile':
        return <ProfilePanel allDeclassified={allDeclassified} />;
      case 'skills':
        return <SkillsPanel allDeclassified={allDeclassified} />;
      case 'evidence':
        return <EvidencePanel onOpenExhibit={onOpenExhibit} />;
      case 'field':
        return <FieldPanel allDeclassified={allDeclassified} />;
      case 'academic':
        return <AcademicPanel />;
      case 'leads':
        return <LeadsPanel />;
      case 'unclassified':
        return <UnclassifiedPanel />;
      default:
        return <ProfilePanel allDeclassified={allDeclassified} />;
    }
  };

  return (
    <div
      id="stage-pages"
      className="flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl"
    >
      {/* Stacked Page Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg">
        <button
          type="button"
          onClick={onBackToBoard}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Case Board</span>
        </button>

        <span
          id="page-counter"
          className="font-label text-label-md text-dark-on-surface-variant uppercase tracking-widest tabular-nums"
        >
          PAGE {pageNum} OF 07 // {CASE_TITLES[activeId]}
        </span>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onPrevPage}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <span>Prev Page</span>
          </button>
          <button
            type="button"
            onClick={onNextPage}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-olive text-on-olive rounded-sm font-label text-label-sm uppercase hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <span>Next Page</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      {/* Physical Stacked-Pages Wrapper */}
      <div className="relative pb-gutter-lg pr-gutter-md">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 bg-paper-muted border border-light-outline-variant rounded-sm opacity-65 shadow-md"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 bg-paper border border-light-outline-variant rounded-sm opacity-80 shadow-md"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-1 translate-y-1 bg-paper-elevated border border-light-outline-variant rounded-sm opacity-95 shadow-md"
        />

        {/* Metallic Paperclip Holding Stacked Pages */}
        <div
          aria-hidden="true"
          className="absolute -top-4 left-6 z-20 pointer-events-none drop-shadow-md"
        >
          <svg width="24" height="54" viewBox="0 0 26 58" fill="none">
            <path
              d="M18 14V44C18 49.5228 13.5228 54 8 54C2.47715 54 -2 49.5228 -2 44V10C-2 5.58172 1.58172 2 6 2C10.4183 2 14 5.58172 14 10V38C14 40.7614 11.7614 43 9 43C6.23858 43 4 40.7614 4 38V14"
              transform="translate(5 1)"
              stroke="#8D928C"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Active Stacked Page Container */}
        <div key={flipNonce} id="stacked-page-frame" className={`relative ${flipClass}`}>
          {renderPanel()}

          <button
            type="button"
            onClick={onNextPage}
            aria-label="Flip to next page"
            title="Click page corner to flip to next page"
            className="page-curl-btn absolute bottom-0 right-0 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
          >
            <span className="page-curl-corner block w-8 h-8 rounded-tl-sm" />
          </button>
        </div>
      </div>

      {/* Bottom Page-Turn Bar */}
      <div className="mt-gutter-md flex items-center justify-between gap-gutter-md border-t border-dark-outline-variant pt-gutter-md">
        <button
          type="button"
          onClick={onPrevPage}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-on-surface-variant hover:text-dark-on-surface uppercase cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            west
          </span>
          <span>Previous Page</span>
        </button>
        <span className="font-label text-label-sm text-dark-on-surface-variant uppercase hidden sm:inline">
          CLICK PAGE CORNER OR NEXT / PREV TO FLIP
        </span>
        <button
          type="button"
          onClick={onNextPage}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:text-dark-on-surface uppercase cursor-pointer"
        >
          <span>Next Page</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            east
          </span>
        </button>
      </div>
    </div>
  );
}
