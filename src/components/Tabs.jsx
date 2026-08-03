import React from 'react';
import './Tabs.css';

function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'lore', label: 'Lore' },
    { id: 'factions', label: 'Facciones' },
    { id: 'missions', label: 'Misiones Activas' },
    { id: 'objectives', label: 'Objetivos Claves' }
  ];

  return (
    <div className="tabs-container">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === tab.id ? null : tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
