import { useState, useEffect } from 'react';
import './index.css';
import Tabs from './components/Tabs';
import Lore from './components/Lore';
import Factions from './components/Factions';
import Missions from './components/Missions';

function App() {
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const renderContent = () => {
    if (!activeTab) return null;

    let content;
    switch(activeTab) {
      case 'lore': content = <Lore />; break;
      case 'factions': content = <Factions />; break;
      case 'missions': content = <Missions />; break;
      default: content = null;
    }

    return (
      <div className="parchment-overlay-wrapper" onClick={() => setActiveTab(null)}>
        <div className="parchment-unroll" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={() => setActiveTab(null)} title="Cerrar Pergamino">✖</button>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Map placed on top of the wooden table background */}
      <div className="map-on-table">
        <img src="/mapa_campana.png" alt="Mapa de la campaña" />
      </div>

      <div className="lighting-overlay"></div>
      
      <header className="app-header">
        <h1>El Camino de la Santa</h1>
      </header>

      {/* Navigation moved to the side */}
      <nav className="side-nav">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </nav>

      <main className="content-container">
        {renderContent()}
      </main>
    </div>
  )
}

export default App;
