import React, { useState } from 'react';
import { useData } from '../useData';
import './Objectives.css';

const DEFAULT_OBJECTIVES = [
  {
    id: 'obj-1',
    title: 'Proteger a la Enviada Divina (Lu)',
    type: 'Principal',
    status: 'en_progreso',
    description: 'Garantizar la seguridad e integridad física y espiritual de la Santa en su periplo por el imperio, custodiándola de los asesinos imperiales y los fanáticos teocráticos.',
    reward: 'Garantiza el crecimiento del movimiento sagrado y la fe del pueblo.'
  },
  {
    id: 'obj-2',
    title: 'Consolidar la Alianza entre Rebeldes y Hombres Libres',
    type: 'Secundario',
    status: 'activo',
    description: 'Establecer puentes diplomáticos entre los veteranos militares de Krause y las fuerzas de esclavos liberados para coordinar un frente unificado contra la Corona.',
    reward: 'Desbloquea apoyo táctico conjunto y red de inteligencia extendida.'
  },
  {
    id: 'obj-3',
    title: 'Desvelar la Corrupción en el Convento Central',
    type: 'Principal',
    status: 'en_progreso',
    description: 'Investigar las oscuras influencias en la cúpula de la Santa Iglesia para devolver la pureza doctrinal a las órdenes militares y al clero.',
    reward: 'Respaldo del brazo militar de la Iglesia Germánica.'
  }
];

const STATUS_MAP = {
  en_progreso: { label: 'En Progreso', className: 'status-progress', icon: '⏳' },
  activo: { label: 'Activo', className: 'status-active', icon: '✦' },
  completado: { label: 'Completado', className: 'status-completed', icon: '✓' },
  fallido: { label: 'Fallido', className: 'status-failed', icon: '✕' }
};

function Objectives() {
  const { data } = useData();
  const objectives = Array.isArray(data.objectives) && data.objectives.length > 0 
    ? data.objectives 
    : DEFAULT_OBJECTIVES;

  const [filter, setFilter] = useState('all');

  const filtered = objectives.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <div className="objectives-container">
      <h2 className="objectives-title">Objetivos Claves</h2>
      <p className="objectives-subtitle">— Prioridades y Metas de la Campaña —</p>

      <div className="objectives-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todos ({objectives.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'en_progreso' ? 'active' : ''}`}
          onClick={() => setFilter('en_progreso')}
        >
          ⏳ En Progreso
        </button>
        <button 
          className={`filter-btn ${filter === 'activo' ? 'active' : ''}`}
          onClick={() => setFilter('activo')}
        >
          ✦ Activos
        </button>
        <button 
          className={`filter-btn ${filter === 'completado' ? 'active' : ''}`}
          onClick={() => setFilter('completado')}
        >
          ✓ Completados
        </button>
        <button 
          className={`filter-btn ${filter === 'fallido' ? 'active' : ''}`}
          onClick={() => setFilter('fallido')}
        >
          ✕ Fallidos
        </button>
      </div>

      <div className="objectives-grid">
        {filtered.length === 0 ? (
          <p className="objectives-empty">No hay objetivos registrados en esta categoría.</p>
        ) : (
          filtered.map((item, idx) => {
            const st = STATUS_MAP[item.status] || STATUS_MAP.activo;
            return (
              <div key={item.id || idx} className={`objective-card ${st.className}`}>
                <div className="objective-card-header">
                  <div className="objective-header-top">
                    <span className="objective-type">{item.type || 'Objetivo'}</span>
                    <span className={`objective-status ${st.className}`}>
                      {st.icon} {st.label}
                    </span>
                  </div>
                  <h3 className="objective-card-title">{item.title}</h3>
                </div>

                <div className="objective-card-body">
                  <p className="objective-description">{item.description}</p>

                  {item.reward && (
                    <div className="objective-reward">
                      <span className="reward-label">🏆 Recompensa / Impacto:</span>
                      <p>{item.reward}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Objectives;
