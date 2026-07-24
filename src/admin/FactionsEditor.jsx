import React, { useState } from 'react';
import { ImageField, MoveButtons, TextArea, TextInput } from './Fields';
import { moveItem, removeAt, replaceAt } from './arrays';
import { newId } from './api';

const emptyFaction = () => ({
  id: newId('faction'),
  name: 'Nueva facción',
  quote: '',
  description: '',
  image: '',
  npcs: [],
});

const emptyNpc = () => ({
  id: newId('npc'),
  name: 'Nuevo personaje',
  role: '',
  image: '',
  description: '',
});

function NpcEditor({ npc, index, total, onChange, onRemove, onMove }) {
  const [open, setOpen] = useState(false);
  const set = patch => onChange({ ...npc, ...patch });

  return (
    <div className={`adm-sub-card ${open ? 'is-open' : ''}`}>
      <div className="adm-sub-head">
        <button type="button" className="adm-disclosure" onClick={() => setOpen(!open)}>
          <span className="adm-chevron">{open ? '▾' : '▸'}</span>
          {npc.image
            ? <img className="adm-mini-thumb" src={npc.image} alt="" />
            : <span className="adm-mini-thumb adm-mini-empty">{npc.name.charAt(0) || '?'}</span>}
          <span className="adm-sub-title">{npc.name || 'Sin nombre'}</span>
          {npc.role && <span className="adm-sub-role">{npc.role}</span>}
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
          <div className="adm-grid-2">
            <TextInput label="Nombre" value={npc.name} onChange={v => set({ name: v })} />
            <TextInput
              label="Rol"
              hint="Se muestra bajo el nombre"
              value={npc.role}
              onChange={v => set({ role: v })}
            />
          </div>
          <ImageField
            label="Retrato"
            hint="Se recorta en círculo"
            shape="circle"
            value={npc.image}
            onChange={v => set({ image: v })}
          />
          <TextArea
            label="Descripción"
            hint="Aparece al hacer clic en el personaje"
            value={npc.description}
            onChange={v => set({ description: v })}
          />
        </div>
      )}
    </div>
  );
}

function FactionsEditor({ value, onChange }) {
  const factions = value ?? [];
  const [selected, setSelected] = useState(0);

  const faction = factions[selected];
  const setFaction = patch =>
    onChange(replaceAt(factions, selected, { ...faction, ...patch }));

  const removeFaction = () => {
    if (!confirm(`¿Eliminar la facción "${faction.name}" y todos sus personajes?`)) return;
    onChange(removeAt(factions, selected));
    setSelected(Math.max(0, selected - 1));
  };

  const npcs = faction?.npcs ?? [];
  const setNpcs = next => setFaction({ npcs: next });

  return (
    <section className="adm-section">
      <header className="adm-section-head">
        <div>
          <h2>Facciones y personajes</h2>
          <p className="adm-section-sub">
            Cada facción tiene su cita, su descripción y sus miembros notables.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-add"
          onClick={() => { onChange([...factions, emptyFaction()]); setSelected(factions.length); }}
        >
          + Nueva facción
        </button>
      </header>

      {factions.length === 0 ? (
        <p className="adm-empty">No hay facciones. Creá la primera con el botón de arriba.</p>
      ) : (
        <div className="adm-split">
          <aside className="adm-list">
            {factions.map((f, i) => (
              <div key={f.id ?? i} className={`adm-list-item ${i === selected ? 'is-active' : ''}`}>
                <button type="button" className="adm-list-btn" onClick={() => setSelected(i)}>
                  <span className="adm-list-name">{f.name || 'Sin nombre'}</span>
                  <span className="adm-list-meta">{(f.npcs ?? []).length} personajes</span>
                </button>
                <MoveButtons
                  index={i}
                  total={factions.length}
                  onMove={(from, to) => { onChange(moveItem(factions, from, to)); setSelected(to); }}
                />
              </div>
            ))}
          </aside>

          <div className="adm-detail">
            <div className="adm-card">
              <div className="adm-card-head">
                <h3>Datos de la facción</h3>
                <button type="button" className="adm-btn adm-btn-ghost adm-btn-danger" onClick={removeFaction}>
                  Eliminar facción
                </button>
              </div>

              <TextInput label="Nombre" value={faction.name} onChange={v => setFaction({ name: v })} />
              <TextArea
                label="Cita"
                hint="Se muestra destacada en cursiva"
                value={faction.quote}
                onChange={v => setFaction({ quote: v })}
                minRows={2}
              />
              <TextArea
                label="Descripción"
                value={faction.description}
                onChange={v => setFaction({ description: v })}
                minRows={6}
              />
              <ImageField
                label="Emblema (opcional)"
                hint="Si lo dejás vacío, la facción se ve como hasta ahora"
                value={faction.image}
                onChange={v => setFaction({ image: v })}
              />
            </div>

            <div className="adm-card">
              <div className="adm-card-head">
                <h3>Personajes ({npcs.length})</h3>
                <button
                  type="button"
                  className="adm-btn adm-btn-add"
                  onClick={() => setNpcs([...npcs, emptyNpc()])}
                >
                  + Agregar personaje
                </button>
              </div>

              {npcs.length === 0 ? (
                <p className="adm-empty">
                  Sin personajes. La página mostrará «Aún no hay miembros conocidos registrados».
                </p>
              ) : (
                npcs.map((npc, i) => (
                  <NpcEditor
                    key={npc.id ?? i}
                    npc={npc}
                    index={i}
                    total={npcs.length}
                    onChange={next => setNpcs(replaceAt(npcs, i, next))}
                    onRemove={() => setNpcs(removeAt(npcs, i))}
                    onMove={(from, to) => setNpcs(moveItem(npcs, from, to))}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default FactionsEditor;
