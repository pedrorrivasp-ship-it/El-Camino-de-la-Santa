import React, { useEffect, useMemo, useState } from 'react';
import { useData } from '../useData';
import { clearPassword, getPassword, listImages, login, saveData, setPassword } from './api';
import LoreEditor from './LoreEditor';
import FactionsEditor from './FactionsEditor';
import MissionsEditor from './MissionsEditor';
import ObjectivesEditor from './ObjectivesEditor';
import SiteEditor from './SiteEditor';
import './Admin.css';

const SECTIONS = [
  { id: 'site', label: 'General' },
  { id: 'lore', label: 'Lore' },
  { id: 'factions', label: 'Facciones' },
  { id: 'missions', label: 'Misiones' },
  { id: 'objectives', label: 'Objetivos' },
];

function LoginScreen({ onSuccess }) {
  const [password, setInput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      setPassword(password);
      await login(password);
      onSuccess();
    } catch (err) {
      clearPassword();
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-login">
      <form className="adm-login-box" onSubmit={submit}>
        <h1>El Camino de la Santa</h1>
        <p className="adm-login-sub">Panel de administración</p>
        <input
          className="adm-input"
          type="password"
          value={password}
          autoFocus
          placeholder="Contraseña"
          onChange={e => setInput(e.target.value)}
        />
        {error && <p className="adm-error">{error}</p>}
        <button className="adm-btn adm-btn-primary" disabled={busy || !password}>
          {busy ? 'Verificando…' : 'Entrar'}
        </button>
        <a className="adm-login-back" href="/">← Volver a la página</a>
      </form>
    </div>
  );
}

function Admin() {
  const { data, reload, loading } = useData();

  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [section, setSection] = useState('site');
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  // The public page locks the body to the viewport; the panel needs to scroll.
  useEffect(() => {
    document.body.classList.add('admin-mode');
    return () => document.body.classList.remove('admin-mode');
  }, []);

  // Validate any password kept from a previous visit before showing the panel.
  useEffect(() => {
    if (!getPassword()) { setChecking(false); return; }
    listImages()
      .then(() => setAuthed(true))
      .catch(() => clearPassword())
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (!loading && draft === null) setDraft(structuredClone(data));
  }, [loading, data, draft]);

  const dirty = useMemo(
    () => draft !== null && JSON.stringify(draft) !== JSON.stringify(data),
    [draft, data],
  );

  // Guard against losing edits to an accidental tab close or refresh.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (checking) return <div className="adm-boot">Cargando…</div>;
  if (!authed) return <LoginScreen onSuccess={() => setAuthed(true)} />;
  if (draft === null) return <div className="adm-boot">Cargando contenido…</div>;

  const update = patch => setDraft(prev => ({ ...prev, ...patch }));

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      await saveData(draft);
      await reload();
      setDraft(structuredClone(draft));
      setStatus({ kind: 'ok', message: 'Cambios guardados.' });
    } catch (err) {
      if (err.status === 401) {
        clearPassword();
        setAuthed(false);
        return;
      }
      setStatus({ kind: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    if (!confirm('¿Descartar todos los cambios sin guardar?')) return;
    setDraft(structuredClone(data));
    setStatus(null);
  };

  return (
    <div className="adm-root">
      <header className="adm-topbar">
        <div className="adm-brand">
          <span className="adm-brand-mark">✦</span>
          <div>
            <strong>El Camino de la Santa</strong>
            <span className="adm-brand-sub">Panel de administración</span>
          </div>
        </div>

        <div className="adm-topbar-actions">
          {status && (
            <span className={`adm-status adm-status-${status.kind}`}>{status.message}</span>
          )}
          <span className={`adm-dirty ${dirty ? 'is-dirty' : ''}`}>
            {dirty ? '● Cambios sin guardar' : '✓ Todo guardado'}
          </span>
          <a className="adm-btn adm-btn-ghost" href="/">Ver página</a>
          <button
            type="button"
            className="adm-btn adm-btn-ghost"
            onClick={handleDiscard}
            disabled={!dirty || saving}
          >
            Descartar
          </button>
          <button
            type="button"
            className="adm-btn adm-btn-primary"
            onClick={handleSave}
            disabled={!dirty || saving}
          >
            {saving ? 'Guardando…' : 'Guardar cambios'}
          </button>
          <button
            type="button"
            className="adm-btn adm-btn-ghost"
            onClick={() => { clearPassword(); setAuthed(false); }}
            title="Cerrar sesión"
          >
            Salir
          </button>
        </div>
      </header>

      <div className="adm-body">
        <nav className="adm-nav">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              type="button"
              className={`adm-nav-btn ${section === s.id ? 'is-active' : ''}`}
              onClick={() => setSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <main className="adm-main">
          {section === 'site' && (
            <SiteEditor value={draft.site} onChange={site => update({ site })} />
          )}
          {section === 'lore' && (
            <LoreEditor value={draft.lore} onChange={lore => update({ lore })} />
          )}
          {section === 'factions' && (
            <FactionsEditor value={draft.factions} onChange={factions => update({ factions })} />
          )}
          {section === 'missions' && (
            <MissionsEditor
              value={draft.missions}
              note={draft.missionsNote}
              onChange={missions => update({ missions })}
              onChangeNote={missionsNote => update({ missionsNote })}
            />
          )}
          {section === 'objectives' && (
            <ObjectivesEditor
              value={draft.objectives}
              onChange={objectives => update({ objectives })}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default Admin;
