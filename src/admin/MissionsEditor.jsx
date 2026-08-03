import React, { useState } from 'react';
import { ColorInput, ImageField, MoveButtons, TextArea, TextInput } from './Fields';
import { moveItem, removeAt, replaceAt } from './arrays';
import { newId } from './api';

const emptyMission = () => ({
  id: newId('mission'),
  title: 'Nueva misión',
  type: 'Principal',
  status: 'activa',
  faction: '',
  factionColor: '#7b3b3b',
  location: '',
  background: '',
  objective: '',
  reward: '',
  consequence: '',
  rewardLabel: 'Recompensa de Facción',
  image: '',
});

const STATUS_OPTIONS = [
  { value: 'activa', label: '✦ Activa' },
  { value: 'en_progreso', label: '⏳ En Progreso' },
  { value: 'completada', label: '✓ Completada' },
  { value: 'fallida', label: '✕ Fallida' },
];

function MissionCard({ mission, index, total, onChange, onRemove, onMove }) {
  const [open, setOpen] = useState(false);
  const set = patch => onChange({ ...mission, ...patch });

  return (
    <div className={`adm-card ${open ? 'is-open' : ''}`}>
      <div className="adm-card-head">
        <button type="button" className="adm-disclosure" onClick={() => setOpen(!open)}>
          <span className="adm-chevron">{open ? '▾' : '▸'}</span>
          <span className="adm-mission-num">#{index + 1}</span>
          <span className="adm-sub-title">{mission.title || 'Sin título'}</span>
          {mission.type && (
            <span className="adm-tag">
              {mission.type}
            </span>
          )}
          {mission.status && (
            <span className="adm-tag" style={{ marginLeft: '0.4rem', opacity: 0.85 }}>
              {STATUS_OPTIONS.find(s => s.value === mission.status)?.label || mission.status}
            </span>
          )}
          {mission.faction && (
            <span className="adm-tag" style={{ color: mission.factionColor, borderColor: mission.factionColor, marginLeft: '0.4rem' }}>
              ⚔ {mission.faction}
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
          <TextInput label="Título" value={mission.title} onChange={v => set({ title: v })} />

          <div className="adm-grid-2">
            <TextInput
              label="Tipo / Categoría"
              hint="Ej: Principal, Secundaria, Personal"
              value={mission.type || 'Principal'}
              onChange={v => set({ type: v })}
            />
            <div className="adm-field">
              <label className="adm-label">Estado de la misión</label>
              <select
                className="adm-input"
                value={mission.status || 'activa'}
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

          <div className="adm-grid-2">
            <TextInput
              label="Facción o grupo"
              hint="Se muestra junto al ⚔"
              value={mission.faction}
              onChange={v => set({ faction: v })}
            />
            <ColorInput
              label="Color de la facción"
              hint="Tiñe la etiqueta de la misión"
              value={mission.factionColor}
              onChange={v => set({ factionColor: v })}
            />
          </div>

          <TextInput label="Ubicación" value={mission.location} onChange={v => set({ location: v })} />
          <TextArea label="Trasfondo" value={mission.background} onChange={v => set({ background: v })} minRows={5} />
          <TextArea label="Objetivo" value={mission.objective} onChange={v => set({ objective: v })} minRows={4} />

          <div className="adm-grid-2">
            <TextInput
              label="Etiqueta de recompensa"
              hint="Ej: Recompensa de Facción o Recompensa Personal"
              value={mission.rewardLabel}
              onChange={v => set({ rewardLabel: v })}
            />
            <div />
          </div>

          <div className="adm-grid-2">
            <TextArea label="Recompensa" value={mission.reward} onChange={v => set({ reward: v })} minRows={4} />
            <TextArea
              label="Consecuencia si se ignora"
              value={mission.consequence}
              onChange={v => set({ consequence: v })}
              minRows={4}
            />
          </div>

          <ImageField
            label="Imagen de la misión (opcional)"
            hint="Se muestra al desplegar la misión"
            shape="wide"
            value={mission.image}
            onChange={v => set({ image: v })}
          />
        </div>
      )}
    </div>
  );
}

function MissionsEditor({ value, note, onChange, onChangeNote }) {
  const missions = value ?? [];
  const missionsNote = note ?? { label: 'Nota del Cronista', text: '' };

  return (
    <section className="adm-section">
      <header className="adm-section-head">
        <div>
          <h2>Misiones activas</h2>
          <p className="adm-section-sub">
            La numeración (#1, #2…) se calcula por el orden de la lista. Puedes definir el tipo y el estado de cada misión.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-add"
          onClick={() => onChange([...missions, emptyMission()])}
        >
          + Nueva misión
        </button>
      </header>

      {missions.length === 0 ? (
        <p className="adm-empty">No hay misiones cargadas.</p>
      ) : (
        missions.map((mission, i) => (
          <MissionCard
            key={mission.id ?? i}
            mission={mission}
            index={i}
            total={missions.length}
            onChange={next => onChange(replaceAt(missions, i, next))}
            onRemove={() => onChange(removeAt(missions, i))}
            onMove={(from, to) => onChange(moveItem(missions, from, to))}
          />
        ))
      )}

      <div className="adm-card">
        <div className="adm-card-head">
          <h3>Nota al pie</h3>
        </div>
        <TextInput
          label="Título de la nota"
          value={missionsNote.label}
          onChange={v => onChangeNote({ ...missionsNote, label: v })}
        />
        <TextArea
          label="Texto"
          hint="Dejalo vacío para ocultar la nota por completo"
          value={missionsNote.text}
          onChange={v => onChangeNote({ ...missionsNote, text: v })}
        />
      </div>
    </section>
  );
}

export default MissionsEditor;
