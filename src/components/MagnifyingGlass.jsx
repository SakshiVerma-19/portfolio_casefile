import { useEffect, useState } from 'react';
import magnifyingGlassImg from '../../assets/magnifying glass.png';

const ZOOM = 1.65;
// Native image dimensions: 1432 x 912 (aspect ratio 1.57)
const GLASS_WIDTH = 280;
const GLASS_HEIGHT = Math.round(GLASS_WIDTH * (912 / 1432)); // ~178px

// Exact lens aperture inside magnifying glass.png
const LENS_LEFT_PCT = 0.015;
const LENS_TOP_PCT = 0.025;
const LENS_W_PCT = 0.48;
const LENS_H_PCT = 0.75;

const LENS_WIDTH = GLASS_WIDTH * LENS_W_PCT;
const LENS_HEIGHT = GLASS_HEIGHT * LENS_H_PCT;
const LENS_CENTER_X = GLASS_WIDTH * (LENS_LEFT_PCT + LENS_W_PCT / 2);
const LENS_CENTER_Y = GLASS_HEIGHT * (LENS_TOP_PCT + LENS_H_PCT / 2);

export default function MagnifyingGlass({ renderLensContent, isBookOpen = false }) {
  const [isPickedUp, setIsPickedUp] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isPickedUp) return;

    const handlePointerMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsPickedUp(false);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPickedUp]);

  const handlePickUp = (e) => {
    e.stopPropagation();
    setPos({ x: e.clientX, y: e.clientY });
    setIsPickedUp(true);
  };

  const handlePutDown = () => {
    setIsPickedUp(false);
  };

  return (
    <>
      {/* Resting Magnifying Glass on the right side of the case file */}
      {!isPickedUp && (
        <button
          type="button"
          onClick={handlePickUp}
          title="Pick up magnifying glass"
          aria-label="Pick up magnifying glass"
          className={`desk-prop group hidden md:block fixed z-[24] cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-full transition-all duration-500 ease-out ${
            isBookOpen
              ? 'right-[1%] lg:right-[2%] top-[66%] w-28 lg:w-32 rotate-[24deg]'
              : 'right-[20%] lg:right-[23%] top-[54%] w-36 lg:w-44 rotate-[14deg]'
          }`}
        >
          <img
            src={magnifyingGlassImg}
            alt="Magnifying glass"
            className="w-full h-auto drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)] select-none pointer-events-none"
          />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change absolute -bottom-7 left-1/2 -translate-x-1/2 -rotate-[14deg] font-label text-label-sm text-dark-on-surface bg-dark-surface-container/95 border border-dark-outline-variant px-gutter-sm py-1 rounded-sm uppercase tracking-wider shadow-xl whitespace-nowrap">
            Pick up magnifying glass
          </span>
        </button>
      )}

      {/* Active Picked-Up Magnifying Glass Lens Overlay */}
      {isPickedUp && (
        <>
          {/* Click anywhere to put the magnifying glass back on the table */}
          <div
            onClick={handlePutDown}
            aria-label="Click to set down magnifying glass"
            className="fixed inset-0 z-[34] cursor-none"
          />

          {/* Top helper hint */}
          <div
            role="status"
            className="pointer-events-none fixed top-16 left-1/2 -translate-x-1/2 z-[36] bg-dark-surface-container/95 border border-dark-outline-variant text-dark-on-surface px-gutter-md py-1 rounded-full shadow-xl font-label text-[11px] uppercase tracking-wider whitespace-nowrap"
          >
            Inspecting ({ZOOM}×) • Click or press Esc to set down
          </div>

          {/* Magnifying Glass Assembly Following Cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[35] will-change-transform"
            style={{
              width: `${GLASS_WIDTH}px`,
              height: `${GLASS_HEIGHT}px`,
              transform: `translate(${pos.x - LENS_CENTER_X}px, ${pos.y - LENS_CENTER_Y}px)`,
            }}
          >
            {/* Clipped Real-Time Magnified Viewport Inside the Lens */}
            <div
              className="absolute rounded-full overflow-hidden desk-surface shadow-[inset_0_0_18px_rgba(0,0,0,0.45)]"
              style={{
                left: `${LENS_LEFT_PCT * 100}%`,
                top: `${LENS_TOP_PCT * 100}%`,
                width: `${LENS_WIDTH}px`,
                height: `${LENS_HEIGHT}px`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: `${viewport.w}px`,
                  height: `${viewport.h}px`,
                  transformOrigin: '0 0',
                  transform: `translate(${LENS_WIDTH / 2 - pos.x * ZOOM}px, ${
                    LENS_HEIGHT / 2 - pos.y * ZOOM
                  }px) scale(${ZOOM})`,
                }}
              >
                {renderLensContent()}
              </div>

              {/* Subtle warm optical glass sheen inside lens */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.16) 0%, rgba(255,245,215,0.04) 45%, rgba(0,0,0,0.18) 100%)',
                }}
              />
            </div>

            {/* Metallic Frame & Handle Image On Top */}
            <img
              src={magnifyingGlassImg}
              alt=""
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.85)] select-none"
            />
          </div>
        </>
      )}
    </>
  );
}
