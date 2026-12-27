import { useEffect, useState } from 'react';
import airpodsCaseImg from '../assets/airpods-case.png';
import airpodLeftImg from '../assets/airpod-left.png';
import airpodRightImg from '../assets/airpod-right.png';
import macbookProImg from '../assets/macbook-pro.png';
import coffeeCupImg from '../assets/coffee-cup.png';
import stickynotesImg from '../../assets/stickynotes.png';
import ploroidImg from '../../assets/ploroid.png';
import lampImg from '../../assets/lamp.png';
import LaptopModal from './LaptopModal';
import EvidencePhotosModal from './EvidencePhotosModal';
import StickyNoteModal from './StickyNoteModal';
import SpotifyPlayerModal from './SpotifyPlayerModal';
import MagnifyingGlass from './MagnifyingGlass';
import OpenBookDossier from './OpenBookDossier';
import {
  EVIDENCE_PHOTOS,
  PORTRAIT_IMAGE_URL,
  STICKY_NOTES,
  TAB_ORDER,
} from '../data/dossierData';

const DOCK_ITEMS = [
  { id: 'profile', icon: 'person', label: 'ABOUT' },
  { id: 'skills', icon: 'terminal', label: 'SKILLS' },
  { id: 'evidence', icon: 'folder_open', label: 'PROJECTS' },
  { id: 'field', icon: 'work', label: 'EXPERIENCE' },
  { id: 'academic', icon: 'school', label: 'ACADEMIC' },
  { id: 'leads', icon: 'explore', label: 'LEADS' },
  { id: 'unclassified', icon: 'mail', label: 'CONTACT', highlight: true },
];

function SilverPaperclip({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="46"
      viewBox="0 0 24 52"
      fill="none"
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(0,0,0,0.55)] ${className}`}
    >
      {/* Back wire shadow */}
      <path
        d="M17 14V38C17 42.97 12.97 47 8 47C3.03 47 -1 42.97 -1 38V11C-1 7.13 2.13 4 6 4C9.87 4 13 7.13 13 11V34C13 36.21 11.21 38 9 38C6.79 38 5 36.21 5 34V16"
        transform="translate(4 1.5)"
        stroke="rgba(0,0,0,0.4)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Metallic silver outer wire */}
      <path
        d="M17 14V38C17 42.97 12.97 47 8 47C3.03 47 -1 42.97 -1 38V11C-1 7.13 2.13 4 6 4C9.87 4 13 7.13 13 11V34C13 36.21 11.21 38 9 38C6.79 38 5 36.21 5 34V16"
        transform="translate(3.5 1)"
        stroke="#B8BDB6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Specular chrome highlight */}
      <path
        d="M17 14V38C17 42.97 12.97 47 8 47C3.03 47 -1 42.97 -1 38V11C-1 7.13 2.13 4 6 4C9.87 4 13 7.13 13 11V34"
        transform="translate(3.1 0.8)"
        stroke="#F4F6F3"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export default function DeskStage({
  isBookOpen,
  activePageIndex,
  allDeclassified,
  onOpenBook,
  onCloseBook,
  onOpenPage,
  onDeclassifyAll,
}) {
  const [approvedNotes, setApprovedNotes] = useState([]);
  const remarks = [...STICKY_NOTES, ...approvedNotes];
  const [stickyIndex, setStickyIndex] = useState(0);
  const [stickyModalOpen, setStickyModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/notes')
      .then((res) => (res.ok ? res.json() : { notes: [] }))
      .then((data) => {
        if (!active || !Array.isArray(data.notes) || data.notes.length === 0) {
          return;
        }
        const formatted = data.notes.map((n, idx) => ({
          verdict: `VERDICT #${String(STICKY_NOTES.length + idx + 1).padStart(
            2,
            '0'
          )}`,
          text: n.text,
          author: n.author || '— Anonymous',
        }));
        setApprovedNotes(formatted);
      })
      .catch(() => {
        // Silently keep default remarks when API is unavailable
      });
    return () => {
      active = false;
    };
  }, []);
  const [laptopOpen, setLaptopOpen] = useState(false);
  const [spotifyOpen, setSpotifyOpen] = useState(false);
  const [evidencePhotosOpen, setEvidencePhotosOpen] = useState(false);
  const [isOpeningFolder, setIsOpeningFolder] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [hasInteractedLamp, setHasInteractedLamp] = useState(false);
  const [currentTime, setCurrentTime] = useState(() =>
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
  );

  useEffect(() => {
    const updateClock = () => {
      setCurrentTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    const timerId = setInterval(updateClock, 1000);
    return () => clearInterval(timerId);
  }, []);

  const toggleLamp = () => {
    setHasInteractedLamp(true);
    setLampOn((prev) => !prev);
  };

  const activeTabId =
    activePageIndex !== null ? TAB_ORDER[activePageIndex] : null;

  const handleOpenFolder = () => {
    if (isOpeningFolder) return;
    setIsOpeningFolder(true);
    setTimeout(() => {
      setIsOpeningFolder(false);
      onOpenBook();
    }, 380);
  };

  const cycleStickyNote = () => {
    setStickyIndex((prev) => (prev + 1) % remarks.length);
  };

  const currentRemark = remarks[stickyIndex] || remarks[0];

  const renderDeskContent = () => (
    <div className="relative min-h-screen w-full flex flex-col justify-between px-gutter-md py-gutter-md md:px-gutter-xl md:py-gutter-lg overflow-hidden">
      {/* Top-Center Digital Clock Pill */}
      <header className="relative z-20 flex items-center justify-center pt-gutter-xs">
        <div className="bg-dark-surface-container/95 border border-dark-outline-variant rounded-md px-gutter-md py-gutter-xs shadow-2xl flex items-center gap-gutter-md">
          <span
            className="inline-block w-2 h-2 rounded-full bg-dark-primary animate-pulse"
            aria-hidden="true"
          />
          <span className="font-label text-title-lg text-dark-on-surface tabular-nums tracking-widest leading-none">
            {currentTime}
          </span>
          <span className="font-label text-label-sm text-dark-on-surface-variant uppercase leading-none">
            IN THE LAB
          </span>
        </div>
      </header>

      {/* MAIN 3D WORKSPACE GRID */}
      <section
        id="desk-stage-grid"
        className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center my-gutter-md"
      >
        {/* LEFT COLUMN: MacBook Pro Field Terminal (Top) + AirPods Pro Set */}
        <div
          className={`${
            isBookOpen ? 'hidden xl:flex xl:col-span-2' : 'lg:col-span-3 flex'
          } lg:flex-col items-center lg:items-start justify-around lg:justify-start gap-gutter-xl order-2 lg:order-1 self-stretch transition-all duration-300 ${
            isOpeningFolder ? 'opacity-70 scale-95' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => setLaptopOpen(true)}
            title="View Sakshi's digital footprint"
            aria-label="View Sakshi's digital footprint"
            className="desk-prop group relative hidden sm:flex flex-col items-start w-56 -rotate-6 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-md"
          >
            <img
              src={macbookProImg}
              alt="MacBook Pro"
              className="w-full h-auto drop-shadow-2xl rounded-sm"
            />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change mt-gutter-xs font-label text-label-sm text-dark-on-surface bg-dark-surface-container/95 border border-dark-outline-variant px-gutter-sm py-1 rounded-sm uppercase tracking-wider shadow-xl whitespace-nowrap">
              View Sakshi&apos;s digital footprint
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSpotifyOpen(true)}
            title="Play lab soundtrack on Spotify"
            aria-label="Play lab soundtrack on Spotify"
            className="desk-prop group relative flex items-center gap-gutter-sm p-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-md"
          >
            <img
              src={airpodsCaseImg}
              alt="AirPods Pro case"
              className="w-16 h-auto drop-shadow-2xl -rotate-6"
            />
            <div className="flex items-center gap-1.5">
              <img
                src={airpodLeftImg}
                alt=""
                className="w-7 h-auto drop-shadow-xl -rotate-12"
              />
              <img
                src={airpodRightImg}
                alt=""
                className="w-7 h-auto drop-shadow-xl rotate-12 translate-y-1"
              />
            </div>
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change absolute -bottom-6 left-1/2 -translate-x-1/2 font-label text-label-sm text-dark-on-surface bg-dark-surface-container/95 border border-dark-outline-variant px-gutter-sm py-1 rounded-sm uppercase tracking-wider shadow-xl whitespace-nowrap">
              ♪ Play soundtrack
            </span>
          </button>
        </div>

        {/* CENTERPIECE: CLOSED MANILA FOLDER OR TWO-PAGE OPEN BOOK DOSSIER */}
        <div
          className={`${
            isBookOpen ? 'lg:col-span-12 xl:col-span-8' : 'lg:col-span-6'
          } flex flex-col items-center justify-center order-1 lg:order-2 w-full`}
        >
          {!isBookOpen ? (
            <>
              <div className="folder-group relative w-full max-w-[390px] pt-gutter-sm pr-gutter-md">
                <div
                  aria-hidden="true"
                  className="folder-sheet-1 absolute top-2 left-gutter-md right-1 bottom-2 bg-paper-elevated border border-light-outline-variant rounded-sm shadow-lg transition-transform duration-dossier-reveal"
                />
                <div
                  aria-hidden="true"
                  className="folder-sheet-2 absolute top-1 left-gutter-sm right-2 bottom-1 bg-paper paper-ruled border border-light-outline-variant rounded-sm shadow-lg transition-transform duration-dossier-reveal flex flex-col justify-between p-gutter-lg"
                >
                  <div className="border-b border-light-outline-variant pb-gutter-sm">
                    <span className="font-label text-label-sm text-stamp uppercase tracking-widest block">
                      CASE BRIEFING // OPENING DOSSIER
                    </span>
                    <span className="font-headline text-headline-md text-on-paper block mt-gutter-xs">
                      Investigation Board
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-olive uppercase">
                    DECLASSIFYING 7 CONNECTED FILES...
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className={`hidden sm:flex items-center justify-center absolute bottom-12 right-0 w-7 h-28 manila-folder-3d border border-light-outline rounded-r-md shadow-xl transition-opacity duration-300 ${
                    isOpeningFolder ? 'opacity-0' : ''
                  }`}
                >
                  <span className="font-label text-label-sm text-on-paper uppercase tracking-widest rotate-90 whitespace-nowrap">
                    SK-042
                  </span>
                </div>

                <div
                  id="btn-open-case"
                  role="button"
                  tabIndex={0}
                  onClick={handleOpenFolder}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenFolder();
                    }
                  }}
                  aria-label="Open Case File: Sakshi"
                  className={`folder-cover folder-cover-3d manila-folder-3d relative w-full aspect-[210/297] rounded-sm p-gutter-lg sm:p-gutter-xl flex flex-col justify-between cursor-pointer text-on-paper border border-light-outline/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary overflow-hidden ${
                    isOpeningFolder ? 'is-opening pointer-events-none' : ''
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="folder-crease absolute inset-y-0 left-0 w-3 pointer-events-none"
                  />

                  {/* Top Row: Paperclipped Polaroid + Confidential Stamp */}
                  <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
                    <div className="relative -rotate-6 -mt-1 -ml-1 w-32 sm:w-36 shrink-0">
                      <SilverPaperclip className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-6 z-30" />
                      <img
                        src={ploroidImg}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-auto drop-shadow-xl select-none pointer-events-none"
                      />
                      <div className="absolute top-[9.5%] left-[26%] right-[26%] bottom-[24.5%] bg-dark-surface overflow-hidden">
                        <img
                          src={PORTRAIT_IMAGE_URL}
                          alt="Subject Sakshi Polaroid"
                          className="w-full h-full object-cover object-top grayscale contrast-125"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-gutter-xs text-right">
                      <span className="animate-stamp stamp-tilt inline-block px-gutter-sm py-1 border-2 border-stamp text-stamp font-label text-label-sm uppercase tracking-widest rounded-sm">
                        CONFIDENTIAL
                      </span>
                      <span className="font-label text-label-sm text-on-paper uppercase tracking-wider whitespace-nowrap">
                        CASE ID: SK-2026-042
                      </span>
                      <span className="font-label text-label-sm text-on-paper uppercase whitespace-nowrap">
                        7 CONNECTED FILES
                      </span>
                    </div>
                  </div>

                  {/* Center Dossier Title Block */}
                  <div className="relative z-10 my-auto pt-gutter-sm">
                    <div className="border-t border-b border-on-paper/25 py-gutter-md">
                      <span className="font-label text-label-sm text-stamp uppercase tracking-widest block mb-gutter-xs">
                        DOSSIER // SUBJECT FILE
                      </span>
                      <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-paper leading-tight">
                        CASE FILE: SAKSHI
                      </h1>
                      <p className="font-body text-body-md text-on-paper mt-gutter-xs">
                        AI / ML &amp; GenAI Engineer — Classified Investigation Archive
                      </p>
                      <div className="mt-gutter-md pt-gutter-sm border-t border-on-paper/15 flex flex-wrap items-center justify-between gap-gutter-xs font-label text-label-sm text-on-paper uppercase">
                        <span>CLEARANCE: LEVEL-4</span>
                        <span>DEPT: APPLIED AI</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Status & Open Prompt */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary uppercase">
                      <span
                        className="w-2 h-2 rounded-full bg-light-primary inline-block"
                        aria-hidden="true"
                      />
                      STATUS: WORK IN PROGRESS
                    </span>
                    <span className="font-label text-label-sm text-on-paper uppercase tracking-widest">
                      TAP FOLDER TO OPEN
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenFolder}
                className={`-mt-4 relative z-20 inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-paper-elevated text-on-paper border border-light-outline shadow-xl hover:bg-olive hover:text-on-olive transition-all duration-300 cursor-pointer font-label text-label-md uppercase tracking-wider ${
                  isOpeningFolder ? 'opacity-0 scale-95 pointer-events-none' : ''
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  folder_open
                </span>
                <span>Open Case File</span>
              </button>
            </>
          ) : (
            <OpenBookDossier
              allDeclassified={allDeclassified}
              onCloseCover={onCloseBook}
              onDeclassifyAll={onDeclassifyAll}
              onOpenPage={onOpenPage}
            />
          )}
        </div>

        {/* RIGHT COLUMN: Sticky Note Pad + Coffee/Eyeglasses Prop + Stacked Evidence */}
        <div
          className={`${
            isBookOpen ? 'hidden xl:flex xl:col-span-2' : 'lg:col-span-3 flex'
          } flex-col gap-gutter-lg items-center lg:items-end order-3 transition-all duration-300 ${
            isOpeningFolder ? 'opacity-70 scale-95' : ''
          }`}
        >
          <div className="flex flex-col items-center w-full max-w-[260px]">
            <div className="desk-prop relative w-full text-on-paper">
              {/* Soft desk shadow beneath sticky note */}
              <div
                aria-hidden="true"
                className="absolute bottom-[16%] left-[18%] right-[15%] h-6 -rotate-[10deg] bg-black/75 blur-md rounded-sm -z-10 pointer-events-none"
              />
              <img
                src={stickynotesImg}
                alt=""
                aria-hidden="true"
                className="w-full h-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.85)] select-none pointer-events-none"
              />
              <div className="absolute top-[18%] left-[18%] right-[16%] bottom-[21%] -rotate-[10deg] flex flex-col justify-between p-3">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[9px] font-semibold text-stamp uppercase tracking-wider">
                    {currentRemark.verdict}
                  </span>
                  <p
                    id="sticky-note-text"
                    className="font-body text-[12px] text-on-paper leading-snug"
                  >
                    {currentRemark.text}
                  </p>
                  <span className="font-label text-[9px] text-on-paper-muted italic text-right">
                    {currentRemark.author}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-on-paper/20">
                  <span
                    id="sticky-note-counter"
                    className="font-label text-[10px] leading-none text-on-paper-muted uppercase"
                  >
                    {String(stickyIndex + 1).padStart(2, '0')} /{' '}
                    {String(remarks.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={cycleStickyNote}
                    className="font-label text-[10px] leading-none text-stamp hover:text-olive uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive px-1 py-0.5"
                  >
                    NEXT ↻
                  </button>
                </div>
              </div>
            </div>

            {/* Leave a Note Button Below Sticky Note */}
            <button
              type="button"
              onClick={() => setStickyModalOpen(true)}
              className="-mt-4 relative z-20 inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-dark-surface-container/95 text-[#EAD683] border border-[#EAD683]/50 font-label text-[11px] uppercase tracking-wider shadow-xl hover:bg-[#EAD683] hover:text-on-paper transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                edit_note
              </span>
              <span>Leave a note</span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:flex items-center justify-center -rotate-12 py-gutter-xs pointer-events-none"
          >
            <img
              src={coffeeCupImg}
              alt=""
              className="w-40 h-auto drop-shadow-2xl opacity-95"
            />
          </div>

          <button
            type="button"
            onClick={() => setEvidencePhotosOpen(true)}
            title="View photographic evidence"
            aria-label="View photographic evidence"
            className="desk-prop relative w-52 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            {/* Back Polaroid: Sunset */}
            <div
              aria-hidden="true"
              className="relative -rotate-[11deg] -translate-x-5 translate-y-4 drop-shadow-xl"
            >
              <SilverPaperclip className="absolute -top-3.5 left-[42%] -rotate-12 z-20 scale-90" />
              <img
                src={ploroidImg}
                alt=""
                className="w-full h-auto select-none pointer-events-none"
              />
              <div className="absolute top-[9.5%] left-[26%] right-[26%] bottom-[24.5%] bg-dark-surface overflow-hidden">
                <img
                  src={EVIDENCE_PHOTOS[2].src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Middle Polaroid: Cat */}
            <div
              aria-hidden="true"
              className="relative rotate-[7deg] translate-x-4 -mt-32 drop-shadow-xl"
            >
              <SilverPaperclip className="absolute -top-3.5 left-[54%] rotate-12 z-20 scale-90" />
              <img
                src={ploroidImg}
                alt=""
                className="w-full h-auto select-none pointer-events-none"
              />
              <div className="absolute top-[9.5%] left-[26%] right-[26%] bottom-[24.5%] bg-dark-surface overflow-hidden">
                <img
                  src={EVIDENCE_PHOTOS[1].src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Front Polaroid: Beach */}
            <div className="relative -rotate-2 -mt-32">
              <SilverPaperclip className="absolute -top-3.5 left-1/2 -translate-x-1/2 rotate-6 z-20 scale-95" />
              <img
                src={ploroidImg}
                alt=""
                aria-hidden="true"
                className="w-full h-auto drop-shadow-2xl select-none pointer-events-none"
              />
              <div className="absolute top-[9.5%] left-[26%] right-[26%] bottom-[24.5%] bg-dark-surface overflow-hidden">
                <img
                  src={EVIDENCE_PHOTOS[0].src}
                  alt="Photographic evidence stack"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-[7%] left-[24%] right-[24%] font-label text-[9px] font-semibold tracking-wider text-on-paper uppercase block text-center leading-tight">
                EVIDENCE: PHOTOS (03)
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Floating Dark Navigation Dock */}
      <footer className="relative z-20 flex flex-col items-center gap-gutter-sm pt-gutter-sm">
        <nav
          aria-label="Quick Dossier Dock"
          className="flex flex-wrap items-center justify-center gap-1 sm:gap-gutter-xs bg-dark-surface-container/95 border border-dark-outline-variant rounded-md px-gutter-sm py-gutter-xs shadow-2xl"
        >
          {DOCK_ITEMS.map((item) => {
            const isActive = activeTabId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenPage(item.id)}
                className={`inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EAD683] text-on-paper font-semibold shadow-sm'
                    : `${
                        item.highlight ? 'text-dark-secondary' : 'text-dark-on-surface'
                      } hover:bg-dark-surface-container-high`
                }`}
              >
                <span
                  className="material-symbols-outlined text-[15px]"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );

  return (
    <main id="stage-table" className="relative min-h-screen overflow-hidden">
      {/* Lamp Lighting Overlays */}
      {/* Near-pitch-black overlay when lamp is OFF so only the lamp is clearly visible */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[25] transition-opacity duration-500 ${
          lampOn ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 10% 90%, rgba(6, 6, 5, 0.72) 0%, rgba(2, 2, 2, 0.94) 28%, rgba(0, 0, 0, 0.97) 100%)',
        }}
      />

      {/* Ambient brighten layer across the whole table when lamp is ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[1] transition-opacity duration-500 ${
          lampOn ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 228, 170, 0.22) 0%, rgba(255, 204, 130, 0.14) 48%, rgba(255, 190, 105, 0.08) 100%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Distinct warm circle of light on the case file when lamp is ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[22] transition-opacity duration-500 ${
          lampOn ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 232, 175, 0.26) 0%, rgba(255, 212, 135, 0.14) 22%, rgba(20, 14, 8, 0.08) 42%, rgba(6, 4, 2, 0.36) 72%, rgba(2, 2, 1, 0.52) 100%)',
        }}
      />

      {/* Landing Prompt to Turn On the Lamp */}
      {!lampOn && !hasInteractedLamp && (
        <div
          role="status"
          className="fixed inset-x-0 top-1/2 -translate-y-1/2 z-30 flex justify-center pointer-events-none px-gutter-md"
        >
          <div className="bg-dark-surface-container/95 border border-dark-outline-variant/80 text-dark-on-surface px-gutter-lg py-gutter-sm rounded-full shadow-[0_18px_40px_rgba(0,0,0,0.85)] flex items-center gap-gutter-sm animate-pulse">
            <span
              className="material-symbols-outlined text-[18px] text-[#F5DC93]"
              aria-hidden="true"
            >
              lightbulb
            </span>
            <span className="font-label text-label-sm uppercase tracking-widest">
              Turn on the lamp to inspect the case file
            </span>
          </div>
        </div>
      )}

      {/* Main Desk Scene */}
      {renderDeskContent()}

      {/* Interactive Magnifying Glass (Right Side of File) */}
      <MagnifyingGlass
        renderLensContent={renderDeskContent}
        isBookOpen={isBookOpen}
      />

      {/* Interactive Desk Lamp (Bottom-Left Corner) */}
      <button
        type="button"
        onClick={toggleLamp}
        aria-pressed={lampOn}
        aria-label={lampOn ? 'Switch desk lamp off' : 'Switch desk lamp on'}
        title={lampOn ? 'Switch lamp off' : 'Switch lamp on'}
        className="desk-prop group fixed -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 z-30 w-52 sm:w-64 md:w-72 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-full"
      >
        {!lampOn && !hasInteractedLamp && (
          <span
            aria-hidden="true"
            className="absolute inset-8 rounded-full border-2 border-[#F5DC93]/60 animate-ping pointer-events-none"
          />
        )}
        <img
          src={lampImg}
          alt="Desk lamp"
          className={`w-full h-auto -scale-x-100 transition-all duration-500 select-none pointer-events-none ${
            lampOn
              ? 'brightness-115 drop-shadow-[0_0_28px_rgba(255,214,130,0.45)]'
              : 'brightness-100 drop-shadow-[0_0_22px_rgba(245,220,147,0.35)]'
          }`}
        />
        <span
          className={`pointer-events-none transition-opacity duration-state-change absolute top-8 left-[58%] font-label text-label-sm bg-dark-surface-container/95 border px-gutter-sm py-1 rounded-sm uppercase tracking-wider shadow-xl whitespace-nowrap ${
            !lampOn && !hasInteractedLamp
              ? 'opacity-100 text-[#F5DC93] border-[#F5DC93]/70'
              : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-dark-on-surface border-dark-outline-variant'
          }`}
        >
          {!lampOn && !hasInteractedLamp
            ? '↙ Turn On Lamp'
            : lampOn
            ? 'Lamp: ON'
            : 'Lamp: OFF'}
        </span>
      </button>

      <LaptopModal isOpen={laptopOpen} onClose={() => setLaptopOpen(false)} />
      <EvidencePhotosModal
        isOpen={evidencePhotosOpen}
        onClose={() => setEvidencePhotosOpen(false)}
      />
      <StickyNoteModal
        isOpen={stickyModalOpen}
        onClose={() => setStickyModalOpen(false)}
      />
      <SpotifyPlayerModal
        isOpen={spotifyOpen}
        onClose={() => setSpotifyOpen(false)}
      />
    </main>
  );
}
