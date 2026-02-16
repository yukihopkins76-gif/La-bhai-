import { useEffect, useState } from 'react';

export function useKeyboardNavigation(itemCount, onEnter, onEscape) {
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowRight':
          setFocusedIndex((prev) => (prev + 1) % itemCount);
          break;
        case 'ArrowLeft':
          setFocusedIndex((prev) => (prev - 1 + itemCount) % itemCount);
          break;
        case 'ArrowDown':
          // Assuming grid has 5 columns, move down by 5
          setFocusedIndex((prev) => (prev + 5) % itemCount);
          break;
        case 'ArrowUp':
          setFocusedIndex((prev) => (prev - 5 + itemCount) % itemCount);
          break;
        case 'Enter':
          onEnter(focusedIndex);
          break;
        case 'Escape':
          onEscape?.();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [itemCount, focusedIndex, onEnter, onEscape]);

  return focusedIndex;
}