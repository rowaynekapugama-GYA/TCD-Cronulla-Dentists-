'use client';
import { useRef, useState } from 'react';

/**
 * Read more / Show less on a Meet the team card (v2.10.4). The full bio is in the page already; this
 * button only shows or hides it, in place. Without JavaScript the full bio shows and this button is
 * hidden (see the <noscript> rule in TeamSection).
 */
export default function TeamCardToggle({ bioId, name }: { bioId: string; name: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    const card = ref.current?.closest('.tc-card');
    const next = !open;
    setOpen(next);
    card?.toggleAttribute('data-open', next);
    // Closing a long bio can leave the card above the screen: bring its top back into view.
    if (!next && card) {
      const top = card.getBoundingClientRect().top;
      if (top < 0) card.scrollIntoView({ block: 'start' });
    }
  };
  return (
    <button ref={ref} type="button" className="tc-toggle" aria-expanded={open} aria-controls={bioId} onClick={toggle}>
      <span>{open ? 'Show less' : 'Read more'}</span>
      <span className="sr-only"> about {name}</span>
      <span className="tc-toggle-icon" aria-hidden="true">
        {open ? '\u2212' : '+'}
      </span>
    </button>
  );
}
