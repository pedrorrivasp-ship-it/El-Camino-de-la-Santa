import React from 'react';
import { useData } from '../useData';

function Lore() {
  const { data } = useData();
  const lore = data.lore ?? { title: '', paragraphs: [] };
  const paragraphs = lore.paragraphs ?? [];

  return (
    <div className="parchment-content-inner">
      <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: '#5c3a21' }}>{lore.title}</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.15rem', lineHeight: '1.9', color: '#3e2723' }}>
        {paragraphs.map((text, idx) => (
          <p key={idx}>
            {idx === 0 && text.length > 0 ? (
              <>
                <span style={{ fontSize: '3rem', fontFamily: 'var(--font-title)', color: '#8b5a2b', float: 'left', lineHeight: '0.8', paddingRight: '10px' }}>{text.charAt(0)}</span>
                {text.slice(1)}
              </>
            ) : text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Lore;
