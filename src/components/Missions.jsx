import React, { useState } from 'react';
import './Missions.css';

const missionsData = [
  {
    id: 1,
    title: 'Asegurar las Rutas del Norte',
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
    id: 2,
    title: 'El Gran Éxodo',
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
    id: 3,
    title: 'El Peregrinaje de la Fe',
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

function Missions() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="missions-container">
      <h2 className="missions-title">Misiones Activas</h2>
      <p className="missions-subtitle">— {missionsData.length} misiones en curso —</p>

      <div className="missions-list">
        {missionsData.map((mission) => (
          <div
            key={mission.id}
            className={`mission-card ${expanded === mission.id ? 'expanded' : ''}`}
            onClick={() => setExpanded(expanded === mission.id ? null : mission.id)}
          >
            <div className="mission-card-header">
              <div className="mission-number">#{mission.id}</div>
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

      <div className="missions-note">
        <span className="missions-note-icon">⚠</span>
        <p>
          <strong>Nota del Cronista:</strong> El grupo solo dispone del tiempo y los recursos para completar <strong>dos (2)</strong> de las tres misiones propuestas. La misión descartada tendrá consecuencias en el desarrollo geopolítico del mapa y en el estado de los aliados.
        </p>
      </div>
    </div>
  );
}

export default Missions;
