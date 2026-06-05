import { useCallback, useRef, useState } from 'react';

const MAX_HISTORY = 100;

export function useUndoRedo(initialValue = '') {
  const [value, setValue] = useState(initialValue);
  const [index, setIndex] = useState(0);
  const historyRef = useRef([initialValue]);
  const indexRef = useRef(0);

  const canUndo = index > 0;
  const canRedo = index < historyRef.current.length - 1;

  const pushState = useCallback((nextValue) => {
    const history = historyRef.current;
    const currentIndex = indexRef.current;

    if (history[currentIndex] === nextValue) {
      setValue(nextValue);
      return;
    }

    let trimmed = history.slice(0, currentIndex + 1);
    trimmed.push(nextValue);

    if (trimmed.length > MAX_HISTORY) {
      trimmed = trimmed.slice(trimmed.length - MAX_HISTORY);
    }

    const nextIndex = trimmed.length - 1;
    historyRef.current = trimmed;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    setValue(nextValue);
  }, []);

  const undo = useCallback(() => {
    if (indexRef.current <= 0) return;
    const nextIndex = indexRef.current - 1;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    setValue(historyRef.current[nextIndex]);
  }, []);

  const redo = useCallback(() => {
    const max = historyRef.current.length - 1;
    if (indexRef.current >= max) return;
    const nextIndex = indexRef.current + 1;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    setValue(historyRef.current[nextIndex]);
  }, []);

  return {
    value,
    setValue: pushState,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
