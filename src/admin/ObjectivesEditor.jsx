import React, { useState } from 'react';
import { MoveButtons, TextArea, TextInput } from './Fields';
import { moveItem, removeAt, replaceAt } from './arrays';
import { newId } from './api';

const emptyObjective = () => ({
  id: newId('obj'),
  title: 'Nuevo Objetivo',
  type: 'Principal',
  status: 'en_progreso',
  description: '',
  reward: '',
});

const STATUS_OPTIONS = [
  { value: 'en_progreso', label: '⏳ En Progreso' },
  { value: 'activo', label: '✦ Activo' },
  { value: 'completado', label: '✓ Completado' },
  { value: 'fallido', label: '✕ Fallido' },
];

function ObjectiveCard({ objective, index, total, onChange, onRemove, onMove }) {
  const [open, setOpen] = useState(false);
  const set = patch => onChange({ ...objective, ...patch });

  return (
    <div className={`adm-card ${open ? 'is-open' : ''}`}>
      <div className="adm-card-head">
        <button type="button" className="adm-disclosure" onClick={() => setOpen(!open)}>
          <span className="adm-chevron">{open ? '▾' : '▸'}</span>
          <span className="adm-mission-num">#{index + 1}</span>
          <span className="adm-sub-title">{objective.title || 'Sin título'}</span>
          {objective.type && (
            <span className="adm-tag">
              {objective.type}
            </span>
          )}
          {objective.status && (
            <span className="adm-tag" style={{ marginLeft: '0.4rem', opacity: 0.8 }}>
              {STATUS_OPTIONS.find(s => s.value === objective.status)?.label || objective.status}
            </span>
          )}
        </button>
        <div className="adm-card-tools">
          <MoveButtons index={index} total={total} onMove={onMove} />
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-danger" onClick={onRemove}>
            Eliminar
          </button>
        </div>
      </div>

      {open && (
        <div className="adm-sub-body">
          <TextInput label="Título del objetivo" value={objective.title} onChange={v => set({ title: v })} />

          <div className="adm-grid-2">
            <TextInput
              label="Tipo / Categoría"
              hint="Ej: Principal, Secundario, Secreto"
              value={objective.type}
              onChange={v => set({ type: v })}
            />
            <div className="adm-field">
              <label className="adm-label">Estado</label>
              <select
                className="adm-input"
                value={objective.status || 'en_progreso'}
                onChange={e => set({ status: e.target.value })}
              >
                {STATUS_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TextArea label="Descripción del objetivo" value={objective.description} onChange={v => set({ description: v })} minRows={4} />
          <TextArea label="Recompensa / Impacto (opcional)" value={objective.reward} onChange={v => set({ reward: v })} minRows={3} />
        </div>
      )}
    </div>
  );
}

function ObjectivesEditor({ value, onChange }) {
  const objectives = value ?? [];

  return (
    <section className="adm-section">
      <header className="adm-section-head">
        <div>
          <h2>Objetivos Claves</h2>
          <p className="adm-section-sub">
            Administra las metas, prioridades y estado de avance de la campaña.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-add"
          onClick={() => onChange([...objectives, emptyObjective()])}
        >
          + Nuevo objetivo
        </button>
      </header>

      {objectives.length === 0 ? (
        <p className="adm-empty">No hay objetivos registrados.</p>
      ) : (
        objectives.map((obj, i) => (
          <ObjectiveCard
            key={obj.id ?? i}
            objective={obj}
            index={i}
            total={objectives.length}
            onChange={next => onChange(replaceAt(objectives, i, next))}
            onRemove={() => onChange(removeAt(objectives, i))}
            onMove={(from, to) => onChange(moveItem(objectives, from, to))}
          />
        ))
      )}
    </section>
  );
}

export default ObjectivesEditor;
