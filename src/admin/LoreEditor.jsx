import React from 'react';
import { TextArea, TextInput, MoveButtons } from './Fields';
import { moveItem, removeAt, replaceAt } from './arrays';

function LoreEditor({ value, onChange }) {
  const lore = value ?? { title: '', paragraphs: [] };
  const paragraphs = lore.paragraphs ?? [];

  const set = patch => onChange({ ...lore, ...patch });
  const setParagraphs = next => set({ paragraphs: next });

  return (
    <section className="adm-section">
      <header className="adm-section-head">
        <div>
          <h2>Lore</h2>
          <p className="adm-section-sub">
            El texto introductorio de la campaña. La primera letra del primer párrafo se
            muestra como capitular decorada.
          </p>
        </div>
      </header>

      <div className="adm-card">
        <TextInput
          label="Título"
          value={lore.title}
          onChange={v => set({ title: v })}
        />
      </div>

      {paragraphs.map((text, index) => (
        <div className="adm-card" key={index}>
          <div className="adm-card-head">
            <h3>Párrafo {index + 1}</h3>
            <div className="adm-card-tools">
              <MoveButtons
                index={index}
                total={paragraphs.length}
                onMove={(from, to) => setParagraphs(moveItem(paragraphs, from, to))}
              />
              <button
                type="button"
                className="adm-btn adm-btn-ghost adm-btn-danger"
                onClick={() => setParagraphs(removeAt(paragraphs, index))}
              >
                Eliminar
              </button>
            </div>
          </div>
          <TextArea
            label=""
            value={text}
            onChange={v => setParagraphs(replaceAt(paragraphs, index, v))}
            minRows={5}
          />
        </div>
      ))}

      <button
        type="button"
        className="adm-btn adm-btn-add"
        onClick={() => setParagraphs([...paragraphs, ''])}
      >
        + Agregar párrafo
      </button>
    </section>
  );
}

export default LoreEditor;
