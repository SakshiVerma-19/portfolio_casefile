import CaseBoard from './CaseBoard';

export default function OpenBookDossier({
  allDeclassified,
  onCloseCover,
  onDeclassifyAll,
  onOpenPage,
}) {
  return (
    <div className="w-full max-w-[920px] flex flex-col items-center animate-book-open">
      {/* Top Book Controls (Close Cover + Declassify All) */}
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm mb-gutter-sm">
        <button
          type="button"
          onClick={onCloseCover}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 bg-dark-surface-container/95 text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface-container-high transition-colors cursor-pointer shadow-xl"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            menu_book
          </span>
          <span>Close Cover</span>
        </button>

        <button
          id="btn-declassify-all"
          type="button"
          onClick={onDeclassifyAll}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 bg-dark-surface-container/95 text-dark-secondary border border-dark-secondary rounded-sm font-label text-label-sm uppercase hover:bg-stamp hover:text-on-stamp hover:border-stamp transition-colors cursor-pointer shadow-xl"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            visibility
          </span>
          <span>{allDeclassified ? 'Declassified' : 'Declassify All'}</span>
        </button>
      </div>

      {/* Physical Open Manila Book Frame Containing the Investigation Board */}
      <div className="relative w-full manila-folder-3d p-2 sm:p-2.5 rounded-md shadow-[0_32px_64px_rgba(0,0,0,0.85)] border border-light-outline/70">
        <div className="relative rounded-sm bg-dark-surface-container border border-light-outline-variant shadow-inner">
          <CaseBoard onOpenPage={onOpenPage} />
        </div>
      </div>
    </div>
  );
}
