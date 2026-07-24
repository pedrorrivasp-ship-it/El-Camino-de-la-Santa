import React, { useEffect, useRef, useState } from 'react';
import { listImages, readFileAsDataUrl, uploadImage } from './api';

export function Field({ label, hint, children }) {
  return (
    <label className="adm-field">
      <span className="adm-label">
        {label}
        {hint && <span className="adm-hint">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export function TextInput({ label, hint, value, onChange, ...rest }) {
  return (
    <Field label={label} hint={hint}>
      <input
        className="adm-input"
        value={value ?? ''}
        onChange={e => onChange(e.target.value)}
        {...rest}
      />
    </Field>
  );
}

/* Grows with its content so long campaign text stays readable while typing. */
export function TextArea({ label, hint, value, onChange, minRows = 4 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <Field label={label} hint={hint}>
      <textarea
        ref={ref}
        className="adm-input adm-textarea"
        rows={minRows}
        value={value ?? ''}
        onChange={e => onChange(e.target.value)}
      />
    </Field>
  );
}

export function ColorInput({ label, hint, value, onChange }) {
  return (
    <Field label={label} hint={hint}>
      <div className="adm-color-row">
        <input
          type="color"
          className="adm-color"
          value={/^#[0-9a-f]{6}$/i.test(value ?? '') ? value : '#7b3b3b'}
          onChange={e => onChange(e.target.value)}
        />
        <input
          className="adm-input"
          value={value ?? ''}
          onChange={e => onChange(e.target.value)}
          placeholder="#7b3b3b"
        />
      </div>
    </Field>
  );
}

/* Upload a new image or reuse one already in the project. */
export function ImageField({ label, hint, value, onChange, shape = 'square' }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [picking, setPicking] = useState(false);
  const [library, setLibrary] = useState([]);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const { path } = await uploadImage(dataUrl, file.name);
      onChange(path);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const openLibrary = async () => {
    setError('');
    try {
      const { images } = await listImages();
      setLibrary(images);
      setPicking(true);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Field label={label} hint={hint}>
      <div className="adm-image-field">
        <div className={`adm-thumb adm-thumb-${shape}`}>
          {value
            ? <img src={value} alt="" />
            : <span className="adm-thumb-empty">Sin imagen</span>}
        </div>

        <div className="adm-image-actions">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={e => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            className="adm-btn"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {busy ? 'Subiendo…' : 'Subir imagen'}
          </button>
          <button type="button" className="adm-btn adm-btn-ghost" onClick={openLibrary}>
            Elegir existente
          </button>
          {value && (
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-danger"
              onClick={() => onChange('')}
            >
              Quitar
            </button>
          )}
          <input
            className="adm-input adm-input-sm"
            value={value ?? ''}
            onChange={e => onChange(e.target.value)}
            placeholder="/mi-imagen.png"
          />
          {error && <p className="adm-error">{error}</p>}
        </div>
      </div>

      {picking && (
        <div className="adm-modal" onClick={() => setPicking(false)}>
          <div className="adm-modal-box" onClick={e => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>Imágenes disponibles</h3>
              <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setPicking(false)}>
                Cerrar
              </button>
            </div>
            <div className="adm-library">
              {library.map(src => (
                <button
                  key={src}
                  type="button"
                  className={`adm-library-item ${value === src ? 'is-current' : ''}`}
                  onClick={() => { onChange(src); setPicking(false); }}
                  title={src}
                >
                  <img src={src} alt="" loading="lazy" />
                  <span>{src.replace(/^\/(uploads\/)?/, '')}</span>
                </button>
              ))}
              {library.length === 0 && <p className="adm-empty">No hay imágenes todavía.</p>}
            </div>
          </div>
        </div>
      )}
    </Field>
  );
}

export function MoveButtons({ index, total, onMove }) {
  return (
    <div className="adm-move">
      <button
        type="button"
        className="adm-icon-btn"
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
        title="Subir"
      >▲</button>
      <button
        type="button"
        className="adm-icon-btn"
        disabled={index === total - 1}
        onClick={() => onMove(index, index + 1)}
        title="Bajar"
      >▼</button>
    </div>
  );
}
