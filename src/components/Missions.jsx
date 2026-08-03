import React, { useState } from 'react';
import { useData } from '../useData';
import './Missions.css';

const DEFAULT_MISSIONS = [
  {
    id: 'm-1',
    title: 'Asegurar las Rutas del Norte',
    type: 'Principal',
    status: 'activa',
    faction: 'Los Rebeldes',
    factionColor: '#7b3b3b',
    location: 'Zonas Disputadas de Krause (Paso del Norte)',
    background: 'Aunque las fuerzas rebeldes han logrado tomar el control táctico de la ciudad de Krause y la fortaleza abandonada, la región circundante continúa nominalmente bajo el yugo de la Corona. Las patrullas imperiales cortan las líneas de suministro hacia el norte.',
    objective: 'Limpiar los caminos de montaña y neutralizar las guarniciones imperiales que bloquean el paso para permitir que los refuerzos del norte lleguen a Krause y consoliden el control de la región.',
    reward: 'Krause se asegura como bastión rebelde permanente, permitiendo a los jugadores solicitar tropas de apoyo o suministros pesados en el futuro.',
    consequence: 'La guarnición de Krause quedará aislada y sufrirá un duro sitio por parte de las fuerzas de la Corona.',
    rewardLabel: 'Recompensa de Facción'
  },
  {
    id: 'm-2',
    title: 'El Gran Éxodo',
    type: 'Principal',
    status: 'activa',
    faction: 'Los Hombres Libres',
    factionColor: '#4a3e28',
    location: 'Frontera del Ducado Von Hellig / Cordillera de las Nieves',
    background: 'Decididos a establecerse en las profundidades del Bosque de los Lamentos, miles de esclavos liberados necesitan trasladarse desde sus campamentos improvisados. Tienen dos caminos de alto riesgo: un peligroso cruce por la traicionera cordillera o una arriesgada infiltración sigilosa por los dominios militarizados del temible Ducado Von Hellig.',
    objective: 'Guiar, proteger o abrir paso a la columna de refugiados hacia el Bosque de los Lamentos eligiendo la ruta de la montaña (supervivencia y bestias) o la del Ducado (sigilo y combate táctico).',
    reward: 'Lealtad incondicional de los Hombres Libres, quienes ofrecerán una red de espionaje, guerrilleros e información en zonas imperiales.',
    consequence: 'La columna de esclavos sufrirá severas bajas intentando cruzar por su cuenta o será capturada y masacrada por la caballería de los Von Hellig.',
    rewardLabel: 'Recompensa de Facción'
  },
  {
    id: 'm-3',
    title: 'El Peregrinaje de la Fe',
    type: 'Personal',
    status: 'en_progreso',
    faction: 'Compañeras — Lena & Abigail',
    factionColor: '#3a4a2e',
    location: 'Convento Central de la Iglesia Germánica (Baluarte de la Fe)',
    background: 'Los horrores de la guerra civil y la corrupción de la cúpula religiosa han sembrado serias dudas en el alma de Lena, quien necesita viajar al Convento Central para meditar, fortalecer su devoción y sembrar la palabra de la Santa entre las hermanas. Por su parte, la joven Abigail ansía la travesía con entusiasmo, impulsada por el deseo de ver de cerca a los legendarios Caballeros Templarios que custodian el recinto, a quienes venera con devoción.',
    objective: 'Escortar a Lena y Abigail hasta el santuario, superar las intrigas políticas del clero local y lograr que la doctrina de la Santa sea escuchada en el seno de la Iglesia.',
    reward: 'Lena refuerza su convicción (otorgando mejoras a sus habilidades divinas/apoyo) y Abigail gana la instrucción o bendición directa de un veterano templario.',
    consequence: 'La fe de Lena se debilitará, afectando su desempeño, mientras que Abigail perderá la oportunidad de conectar con la orden templaria, alejando a la Iglesia de la causa de la Santa.',
    rewardLabel: 'Recompensa Personal'
  }
];

const STATUS_MAP = {
  activa: { label: 'Activa', className: 'status-active', icon: '✦' },
  en_progreso: { label: 'En Progreso', className: 'status-progress', icon: '⏳' },
  completada: { label: 'Completada', className: 'status-completed', icon: '✓' },
  fallida: { label: 'Fallida', className: 'status-failed', icon: '✕' }
};

function Missions() {
  const { data } = useData();
  const rawMissions = data.missions ?? [];
  const missions = rawMissions.length > 0 ? rawMissions : DEFAULT_MISSIONS;
  const note = data.missionsNote ?? {
    label: 'Nota del Cronista',
    text: 'El grupo solo dispone del tiempo y los recursos para completar dos (2) de las tres misiones propuestas. La misión descartada tendrá consecuencias en el desarrollo geopolítico del mapa y en el estado de los aliados.'
  };

  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = missions.filter(m => {
    if (filter === 'all') return true;
    const st = m.status || 'activa';
    return st === filter;
  });

  return (
    <div className="missions-container">
      <h2 className="missions-title">Misiones Activas</h2>
      <p className="missions-subtitle">— {missions.length} misiones registradas —</p>

      <div className="missions-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todas ({missions.length})
        </button>
        <button
          className={`filter-btn ${filter === 'activa' ? 'active' : ''}`}
          onClick={() => setFilter('activa')}
        >
          ✦ Activas
        </button>
        <button
          className={`filter-btn ${filter === 'en_progreso' ? 'active' : ''}`}
          onClick={() => setFilter('en_progreso')}
        >
          ⏳ En Progreso
        </button>
        <button
          className={`filter-btn ${filter === 'completada' ? 'active' : ''}`}
          onClick={() => setFilter('completada')}
        >
          ✓ Completadas
        </button>
        <button
          className={`filter-btn ${filter === 'fallida' ? 'active' : ''}`}
          onClick={() => setFilter('fallida')}
        >
          ✕ Fallidas
        </button>
      </div>

      <div className="missions-list">
        {filtered.length === 0 ? (
          <p className="missions-empty">No hay misiones en esta categoría.</p>
        ) : (
          filtered.map((mission, index) => {
            const stKey = mission.status || 'activa';
            const st = STATUS_MAP[stKey] || STATUS_MAP.activa;
            return (
              <div
                key={mission.id || index}
                className={`mission-card ${st.className} ${expanded === mission.id ? 'expanded' : ''}`}
                onClick={() => setExpanded(expanded === mission.id ? null : mission.id)}
              >
                <div className="mission-card-header">
                  <div className="mission-number">#{index + 1}</div>
                  <div className="mission-header-text">
                    <div className="mission-header-badges">
                      <span className="mission-type-badge">{mission.type || 'Misión'}</span>
                      <span className={`mission-status-badge ${st.className}`}>
                        {st.icon} {st.label}
                      </span>
                      {mission.faction && (
                        <span className="mission-faction" style={{ color: mission.factionColor, borderColor: mission.factionColor }}>
                          ⚔ {mission.faction}
                        </span>
                      )}
                    </div>
                    <h3 className="mission-title">{mission.title}</h3>
                  </div>
                  <span className="mission-chevron">{expanded === mission.id ? '▲' : '▼'}</span>
                </div>

                {expanded === mission.id && (
                  <div className="mission-card-body" onClick={e => e.stopPropagation()}>
                    {mission.image && (
                      <img src={mission.image} alt={mission.title} className="mission-image" />
                    )}
                    {mission.location && (
                      <div className="mission-section">
                        <span className="mission-label">📍 Ubicación</span>
                        <p>{mission.location}</p>
                      </div>
                    )}
                    {mission.background && (
                      <div className="mission-section">
                        <span className="mission-label">📜 Trasfondo</span>
                        <p>{mission.background}</p>
                      </div>
                    )}
                    {mission.objective && (
                      <div className="mission-section">
                        <span className="mission-label">🎯 Objetivo</span>
                        <p>{mission.objective}</p>
                      </div>
                    )}
                    <div className="mission-row">
                      {mission.reward && (
                        <div className="mission-section reward">
                          <span className="mission-label">🏆 {mission.rewardLabel || 'Recompensa'}</span>
                          <p>{mission.reward}</p>
                        </div>
                      )}
                      {mission.consequence && (
                        <div className="mission-section consequence">
                          <span className="mission-label">💀 Consecuencia si se ignora</span>
                          <p>{mission.consequence}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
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
