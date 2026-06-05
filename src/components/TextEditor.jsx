import { useCallback, useEffect, useRef } from 'react';
import { useUndoRedo } from '../hooks/useUndoRedo';

export default function TextEditor() {
  const { value, setValue, undo, redo, canUndo, canRedo } = useUndoRedo('');
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleKeyDown = useCallback(
    (e) => {
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;

      if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (e.key === 'y' || (e.key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    },
    [undo, redo],
  );

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.addEventListener('keydown', handleKeyDown);
    return () => textarea.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="editor">
      <header className="toolbar">
        <h1>Text Editor</h1>
        <div className="actions">
          <button type="button" onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)">
            Undo
          </button>
          <button type="button" onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Y)">
            Redo
          </button>
        </div>
      </header>

      <textarea
        ref={textareaRef}
        className="textarea"
        value={value}
        onChange={handleChange}
        placeholder="Start typing..."
        spellCheck
      />

      <footer className="status">
        <span>{value.length} characters</span>
        <span className="hint">Ctrl+Z undo · Ctrl+Y redo</span>
      </footer>
    </div>
  );
}
