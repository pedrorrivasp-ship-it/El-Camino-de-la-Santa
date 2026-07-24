import React from 'react';
import './Map.css';

function MapView() {
  return (
    <div className="map-wrapper">
      <div className="map-frame">
        <img src="/mapa_campana.png" alt="Mapa de la campaña" className="campaign-map" />
      </div>
    </div>
  );
}

export default MapView;
