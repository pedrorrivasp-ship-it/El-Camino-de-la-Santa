import React, { useState } from 'react';
import { useData } from '../useData';
import './Missions.css';

function Missions() {
  const { data } = useData();
  const missions = data.missions ?? [];
  const note = data.missionsNote;

  const [expanded, setExpanded] = useState(null);

  return (
    <div className="missions-container">
      <h2 className="missions-title">Misiones Activas</h2>
      <p className="missions-subtitle">— {missions.length} misiones en curso —</p>

      <div className="missions-list">
        {missions.map((mission, index) => (
          <div
            key={mission.id}
            className={`mission-card ${expanded === mission.id ? 'expanded' : ''}`}
            onClick={() => setExpanded(expanded === mission.id ? null : mission.id)}
          >
            <div className="mission-card-header">
              <div className="mission-number">#{index + 1}</div>
              <div className="mission-header-text">
                <h3 className="mission-title">{mission.title}</h3>
                <span className="mission-faction" style={{ color: mission.factionColor, borderColor: mission.factionColor }}>
                  ⚔ {mission.faction}
                </span>
              </div>
              <span className="mission-chevron">{expanded === mission.id ? '▲' : '▼'}</span>
            </div>

            {expanded === mission.id && (
              <div className="mission-card-body" onClick={e => e.stopPropagation()}>
                {mission.image && (
                  <img src={mission.image} alt={mission.title} className="mission-image" />
                )}
                <div className="mission-section">
                  <span className="mission-label">📍 Ubicación</span>
                  <p>{mission.location}</p>
                </div>
                <div className="mission-section">
                  <span className="mission-label">📜 Trasfondo</span>
                  <p>{mission.background}</p>
                </div>
                <div className="mission-section">
                  <span className="mission-label">🎯 Objetivo</span>
                  <p>{mission.objective}</p>
                </div>
                <div className="mission-row">
                  <div className="mission-section reward">
                    <span className="mission-label">🏆 {mission.rewardLabel}</span>
                    <p>{mission.reward}</p>
                  </div>
                  <div className="mission-section consequence">
                    <span className="mission-label">💀 Consecuencia si se ignora</span>
                    <p>{mission.consequence}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {note?.text && (
        <div className="missions-note">
          <span className="missions-note-icon">⚠</span>
          <p>
            <strong>{note.label}:</strong> {note.text}
          </p>
        </div>
      )}
    </div>
  );
}

export default Missions;
