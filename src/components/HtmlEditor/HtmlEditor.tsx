import { useLayoutEffect, useRef } from 'react';
import './html-editor.css';

type HtmlEditorProps = {
  id: string;
  value: string;
  onChange: (html: string) => void;
  placeholder: string;
};

export function HtmlEditor({ id, value, onChange, placeholder }: HtmlEditorProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const wroteFromField = useRef(false);

  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    if (wroteFromField.current) {
      wroteFromField.current = false;
      return;
    }
    if (field.innerHTML !== value) field.innerHTML = value;
  }, [value]);

  function emit() {
    wroteFromField.current = true;
    onChange(fieldRef.current?.innerHTML ?? '');
  }

  function apply(command: 'bold' | 'italic', block?: 'p') {
    fieldRef.current?.focus();
    if (block) document.execCommand('formatBlock', false, block);
    else document.execCommand(command);
    emit();
  }

  return (
    <div className="html-editor">
      <div className="html-editor__tools">
        <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => apply('bold')}>
          Bold
        </button>
        <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => apply('italic')}>
          Italic
        </button>
        <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => apply('bold', 'p')}>
          Paragraph
        </button>
      </div>
      <div
        ref={fieldRef}
        id={id}
        className="html-editor__input"
        contentEditable
        data-placeholder={placeholder}
        onInput={emit}
      />
    </div>
  );
}
