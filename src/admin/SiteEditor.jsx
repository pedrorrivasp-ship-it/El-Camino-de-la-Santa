import React from 'react';
import { ImageField, TextInput } from './Fields';

function SiteEditor({ value, onChange }) {
  const site = value ?? { title: '', mapImage: '' };
  const set = patch => onChange({ ...site, ...patch });

  return (
    <section className="adm-section">
      <header className="adm-section-head">
        <div>
          <h2>General</h2>
          <p className="adm-section-sub">
            El título del encabezado y el mapa que se ve sobre la mesa de madera.
          </p>
        </div>
      </header>

      <div className="adm-card">
        <TextInput
          label="Título de la campaña"
          hint="Se muestra arriba del mapa"
          value={site.title}
          onChange={v => set({ title: v })}
        />
        <ImageField
          label="Imagen del mapa"
          hint="Se muestra centrada sobre la mesa, con una leve rotación"
          shape="wide"
          value={site.mapImage}
          onChange={v => set({ mapImage: v })}
        />
      </div>
    </section>
  );
}

export default SiteEditor;
