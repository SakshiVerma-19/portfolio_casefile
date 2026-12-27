import { useEffect, useState } from 'react';
import stickynotesImg from '../../assets/stickynotes.png';

export default function StickyNoteModal({ isOpen, onClose }) {
  const [noteText, setNoteText] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed || status === 'submitting') return;

    setStatus('submitting');
    setErrorMsg('');
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          note: trimmed,
          alias: author.trim() || 'Anonymous',
        }),
      });

      if (!response.ok) {
        let msg = 'Could not send right now. Please try again.';
        try {
          const data = await response.json();
          if (data?.error) msg = data.error;
        } catch {
          if (response.status === 404) {
            msg = 'API not running locally. Deploy to Vercel to send notes.';
          }
        }
        setErrorMsg(msg);
        setStatus('error');
        return;
      }

      setStatus('sent');
      setNoteText('');
      setAuthor('');
    } catch {
      setErrorMsg('Could not reach server. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Leave a Sticky Note"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="relative w-full max-w-[440px] animate-folder-reveal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sticky note"
          className="absolute top-6 right-6 z-30 inline-flex items-center justify-center w-9 h-9 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-full hover:bg-stamp hover:text-on-stamp hover:border-stamp transition-colors cursor-pointer shadow-lg"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            close
          </span>
        </button>

        {/* Focused Enlarged Sticky Note */}
        <div className="relative w-full">
          <img
            src={stickynotesImg}
            alt=""
            aria-hidden="true"
            className="w-full h-auto drop-shadow-[0_28px_40px_rgba(0,0,0,0.85)] select-none pointer-events-none"
          />

          <div className="absolute top-[19%] left-[19%] right-[17%] bottom-[21%] -rotate-[10deg] flex flex-col justify-between p-4 sm:p-5 text-on-paper">
            {status === 'sent' ? (
              <div className="flex flex-col justify-between h-full text-center py-2">
                <span className="font-label text-label-sm font-semibold text-olive uppercase tracking-widest">
                  Submitted for Review
                </span>
                <div className="flex flex-col gap-2 my-auto">
                  <span
                    className="material-symbols-outlined text-[36px] text-olive mx-auto"
                    aria-hidden="true"
                  >
                    mark_email_read
                  </span>
                  <p className="font-body text-body-md text-on-paper leading-snug">
                    Your note was emailed to Sakshi. It will appear on the board once approved.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-olive text-on-olive font-label text-label-sm uppercase tracking-wider py-2 rounded-sm hover:bg-stamp transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-between h-full gap-2"
              >
                <div>
                  <span className="font-label text-[11px] font-semibold text-stamp uppercase tracking-widest block">
                    Leave a note
                  </span>
                  <p className="font-body text-[10px] text-on-paper-muted mt-0.5 leading-snug">
                    Sent to Sakshi for approval before showing.
                  </p>
                </div>

                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder='e.g. "Guilty of building a dangerously clean portfolio..."'
                  maxLength={140}
                  rows={3}
                  autoFocus
                  required
                  className="w-full min-h-[76px] bg-white/60 border border-on-paper/25 rounded-sm px-2.5 py-2 text-body-sm font-body text-on-paper placeholder:text-on-paper-muted/70 focus:outline-none focus:border-stamp resize-none leading-snug"
                />

                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name / alias (optional)"
                  maxLength={32}
                  className="w-full h-8 bg-white/60 border border-on-paper/25 rounded-sm px-2.5 py-1 text-[11px] font-label text-on-paper placeholder:text-on-paper-muted/70 focus:outline-none focus:border-stamp"
                />

                {status === 'error' && (
                  <span className="font-label text-[9px] text-stamp leading-tight">
                    {errorMsg}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-stamp text-on-stamp font-label text-label-sm uppercase tracking-wider py-2 rounded-sm hover:bg-olive transition-colors cursor-pointer disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send for Approval'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
