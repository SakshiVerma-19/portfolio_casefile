import { useEffect, useState } from 'react';

export default function RedactedText({ secret, allDeclassified, className = 'text-label-sm' }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (allDeclassified) {
      setRevealed(true);
    }
  }, [allDeclassified]);

  return (
    <button
      type="button"
      onClick={() => setRevealed((prev) => !prev)}
      className={`redacted-bar font-label inline ${className} ${revealed ? 'declassified' : ''}`}
    >
      {revealed ? secret : '[REDACTED]'}
    </button>
  );
}
