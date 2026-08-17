import { useState, useEffect } from 'react';
import './index.css';
import Tabs from './components/Tabs';
import Lore from './components/Lore';
import Factions from './components/Factions';
import Missions from './components/Missions';
import Objectives from './components/Objectives';
import MusicPlayer from './components/MusicPlayer';
import Admin from './admin/Admin';
import { useData } from './useData';

/* Tiny path-based router: the site only has the public page and /admin,
   so a routing library would be more machinery than the job needs. */
function useIsAdminRoute() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const onNav = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onNav);
    return () => window.removeEventListener('popstate', onNav);
  }, []);
  return path.replace(/\/+$/, '') === '/admin';
}

function App() {
  const [activeTab, setActiveTab] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const isAdmin = useIsAdminRoute();
  const { data } = useData();

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isAdmin) return <Admin />;

  const site = data.site ?? {};

  const handleClose = () => {
    if (isClosing || !activeTab) return;
    setIsClosing(true);
    setTimeout(() => {
      setActiveTab(null);
      setIsClosing(false);
    }, 750);
  };

  const handleSelectTab = (tabId) => {
    if (isClosing) return;
    if (tabId === activeTab) {
      handleClose();
    } else {
      setIsClosing(false);
      setActiveTab(tabId);
    }
  };

  const renderContent = () => {
    if (!activeTab) return null;

    let content;
    switch(activeTab) {
      case 'lore': content = <Lore />; break;
      case 'factions': content = <Factions />; break;
      case 'missions': content = <Missions />; break;
      case 'objectives': content = <Objectives />; break;
      default: content = null;
    }

    return (
      <div className="parchment-overlay-wrapper" onClick={handleClose}>
        <div 
          className={`parchment-unroll ${isClosing ? 'is-closing' : ''}`} 
          onClick={(e) => e.stopPropagation()}
        >
          {isClosing && <div className="burn-fire-overlay"></div>}
          <button className="close-btn" onClick={handleClose} title="Cerrar Pergamino">✖</button>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Map placed on top of the wooden table background */}
      <div className="map-on-table">
        {site.mapImage && <img src={site.mapImage} alt="Mapa de la campaña" />}
      </div>

      <div className="lighting-overlay"></div>
      <div className="candle-halo"></div>

      <header className="app-header">
        <h1>{site.title}</h1>
      </header>

      {/* Navigation moved to the side */}
      <nav className="side-nav">
        <Tabs activeTab={activeTab} setActiveTab={handleSelectTab} />
      </nav>

      <main className="content-container">
        {renderContent()}
      </main>

      {/* Background Music Widget for Players */}
      <MusicPlayer src="/music/La Pucelle.mp3" title="La Pucelle" />
    </div>
  )
}

export default App;
