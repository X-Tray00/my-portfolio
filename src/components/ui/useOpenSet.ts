import { useState } from 'react';

/**
 * Open rows of an accordion. Rows never close each other: on a phone, closing
 * the one above would pull the row you just tapped off the screen.
 */
export function useOpenSet(first: string) {
  const [open, setOpen] = useState<readonly string[]>([first]);
  return {
    isOpen: (id: string) => open.includes(id),
    toggle: (id: string) =>
      setOpen((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      ),
  };
}
