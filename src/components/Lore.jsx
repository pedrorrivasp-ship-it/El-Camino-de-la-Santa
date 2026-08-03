import React from 'react';
import { useData } from '../useData';
import './Lore.css';

function Lore() {
  const { data } = useData();
  const lore = data.lore ?? { title: '', paragraphs: [] };
  const paragraphs = lore.paragraphs ?? [];

  return (
    <div className="parchment-content-inner">
      <h2 className="lore-title">{lore.title}</h2>

      <div className="lore-body">
        {paragraphs.map((text, idx) => (
          <p key={idx}>
            {idx === 0 && text.length > 0 ? (
              <>
                <span className="lore-dropcap">{text.charAt(0)}</span>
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
