import React, { useState } from 'react';
import { useData } from '../useData';
import './Factions.css';

function Factions() {
  const { data } = useData();
  const factions = data.factions ?? [];

  const [selectedId, setSelectedId] = useState(factions[0]?.id);
  const [selectedNpc, setSelectedNpc] = useState(null);

  // Falling back to the first faction keeps the panel valid when the admin
  // removes whichever one was selected.
  const selectedFaction = factions.find(f => f.id === selectedId) ?? factions[0];

  if (!selectedFaction) {
    return (
      <div className="parchment-content-inner">
        <h2 className="faction-empty-title">Aún no hay facciones registradas.</h2>
      </div>
    );
  }

  const npcs = selectedFaction.npcs ?? [];

  return (
    <div className="factions-layout">
      <div className="factions-sidebar parchment-container">
        <h2 className="factions-title">Facciones</h2>
        <ul className="factions-list">
          {factions.map(faction => (
            <li
              key={faction.id}
              className={`faction-item ${selectedFaction.id === faction.id ? 'selected' : ''}`}
              onClick={() => setSelectedId(faction.id)}
            >
              <span className="faction-name">{faction.name}</span>
              {selectedFaction.id === faction.id && <span className="faction-indicator">✦</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="factions-content parchment-container">
        <div className="faction-heading">
          {selectedFaction.image && (
            <img src={selectedFaction.image} alt="" className="faction-emblem" />
          )}
          <h2 className="faction-name-title">{selectedFaction.name}</h2>
        </div>
        <blockquote className="faction-quote">
          {selectedFaction.quote}
        </blockquote>
        <p className="faction-desc">{selectedFaction.description}</p>

        <div className="divider"></div>

        <h3 className="faction-members-title">
          {npcs.length > 0 ? 'Miembros Notables' : 'Aún no hay miembros conocidos registrados.'}
        </h3>

        {npcs.length > 0 && (
          <div className="npc-grid">
            {npcs.map((npc, idx) => (
              <div
                key={npc.id ?? idx}
                className="npc-card clickable-npc"
                onClick={() => setSelectedNpc(npc)}
                title={`Ver detalles de ${npc.name}`}
              >
                {npc.image ? (
                  <img src={npc.image} alt={npc.name} className="npc-avatar" />
                ) : (
                  <div className="npc-avatar-placeholder">
                    <span className="npc-initial">{npc.name.charAt(0)}</span>
                  </div>
                )}
                <div className="npc-info">
                  <h4>{npc.name}</h4>
                  <p>{npc.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PANEL INDEPENDIENTE PARA EL NPC */}
      {selectedNpc && (
        <div className="npc-details-panel parchment-container">
          <button className="close-npc-btn" onClick={() => setSelectedNpc(null)}>✖</button>
          <div className="npc-modal-header">
            {selectedNpc.image ? (
              <img src={selectedNpc.image} alt={selectedNpc.name} className="npc-modal-avatar" />
            ) : (
              <div className="npc-avatar-placeholder modal-placeholder">
                <span className="npc-initial">{selectedNpc.name.charAt(0)}</span>
              </div>
            )}
            <div className="npc-modal-title">
              <h3>{selectedNpc.name}</h3>
              <p className="npc-modal-role">{selectedNpc.role}</p>
            </div>
          </div>
          <div className="npc-modal-body">
            <p>{selectedNpc.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Factions;
