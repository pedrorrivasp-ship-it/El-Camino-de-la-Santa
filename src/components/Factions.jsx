import React, { useState } from 'react';
import './Factions.css';

const factionsData = [
  {
    id: 'la-santa',
    name: 'La Santa',
    quote: '"Que tiemble la oscuridad, pues no marchamos por el cetro de los hombres, sino por el mandato de los Cielos."',
    description: 'Nacida del milagro en medio del caos, esta facción se agrupa en torno a la figura de la Enviada Divina, una mujer de humilde cuna tocada por la gracia del Altísimo. Sin reclamos de coronas ni ambición de feudos, sus seguidores la ven como la última esperanza de un imperio al borde del abismo.',
    npcs: [
      { name: 'Matilde', role: 'Seguidora', image: 'Matilde.png', description: 'Niña de 15 años y fiel seguidora de Lu, una niña que a pesar de su edad muestra una fe, lealtad y convicción ciega y absoluta hacia la santa además de una gran madurez para su edad.' },
      { name: 'Maria Meyer', role: 'Hija del Baron', image: 'Maria Noble.png', description: 'Joven de 17 años, chica de noble cuna hija del Baron Meyer. Gracias a su cuna noble muestra una gran sabiduría y conocimiento, demostrando grandes capacidades de liderazgo.' },
      { name: 'Emma', role: 'Seguidora', image: 'Emma.png', description: '14 años, la menor de los seguidores, una chica plebeya algo oscura y tímida con cierta afinidad a la brujería.' },
      { name: 'Lena', role: 'Devota Elfa', image: 'Lena.png', description: '17 años, joven plebeya elfa, gran devota y fiel seguidora de dios, una joven con grandes habilidades de curación y apoyo debido a su fe fuerte y absoluta a dios.' },
      { name: 'Abigail', role: 'Aspirante', image: 'Abigail.png', description: '18 años, una chica con un enorme corazón y firmeza, amante del ejercicio y con el sueño de convertirse en una caballera templaria a futuro.' }
    ]
  },
  {
    id: 'rebeldes',
    name: 'Los Rebeldes',
    quote: '"El deber nos exige romper la espada cuando la mano que la sostiene sirve a la tiranía."',
    description: 'Antiguos generales, ilustres comandantes y capitanes veteranos del ejército imperial que, hastiados de la complicidad y el indiferente silencio de la Corona ante las injusticias del régimen, resolvieron repudiar sus juramentos. Alzados en armas desde los bastiones del norte y enclaves estratégicos, su noble y sangriento propósito no es otro que arrancar la peste de la corrupción del trono, liberar al pueblo del dolor y devolver al Sacro Imperio su sagrada e histórica encomienda.',
    npcs: [
      { name: 'Frederick Krause', role: 'Lugarteniente', image: 'Frederick.png', description: 'Lugarteniente importante de la facción rebelde apostado en la región Krause.' },
      { name: 'Gref Vedruv', role: 'Guardia de Élite', image: 'guardia rebelde.jpg', description: 'Guardia de élite perteneciente a la facción rebelde del este, antiguo caballero noble.' }
    ]
  },
  {
    id: 'hombres-libres',
    name: 'Los Hombres Libres',
    quote: '"Mas dulce es el abrazo de la muerte en el campo de batalla que una vida de servidumbre bajo el látigo."',
    description: 'Fuerza nacida del sufrimiento e ignorada por las altas esferas, esta facción la integran antiguos siervos y esclavos que aprovecharon el caos civil para romper sus grilletes. Curtidos por el dolor y los vejámenes de sus antiguos señores, se alzan como una marea implacable cuyo único fin es la erradicación total de sus opresores y la conquista de su libertad. Sin tierras fijas pero movidos por el fervor de los desesperados, los Hombres Libres no conocen el temor a la muerte, pues para ellos la tumba es un lecho más cálido que la servidumbre.',
    npcs: [
      { name: 'Hakim Masai', role: 'Líder', image: 'Hakim Masai.jpg', description: 'Líder de los hombres libres y principal contacto, un hombre con poderes oscuros muy importante.' },
      { name: 'Termina', role: 'Guerrera y Maga', image: 'Termina.jpg', description: 'Una tiefling con grandes habilidades marciales y mágicas, completamente leal a la causa de los hombres libres.' }
    ]
  },
  {
    id: 'iglesia',
    name: 'La Iglesia Germánica',
    quote: '"En la palabra del Creador reside la salvación; en nuestra prudencia, el destino del Imperio."',
    description: 'Cuna espiritual de la nación y cúspide del saber teológico, la Santa Iglesia se erige como el corazón doctrinal que mueve las almas del pueblo. Aunque profesa ser una institución estrictamente neutral y volcada al reino celestial, su arraigo en el pueblo y sus órdenes militares —como las fortalezas monásticas y los caballeros templarios— le otorgan una influencia política devastadora. No obstante, bajo sus imponentes muros de piedra y cúpulas doradas, la división amenaza con fracturar su aparente santidad.',
    npcs: []
  },
  {
    id: 'von-hellig',
    name: 'El Ducado Von Hellig',
    quote: '"El orden no se mendiga con oraciones; se forja con el peso del acero."',
    description: 'La fuerza militar más formidable del imperio, rivalizando en poderío, riqueza y territorio con la mismísima Corona. Famosos por la ferocidad inapelable de sus ordenanzas y la invincibilidad de sus caballeros en armadura pesada, los Von Hellig son el pilar que sostiene el trono del Emperador Augusto. Sin embargo, tras sus estandartes carmesíes se esconde la cuna misma de la degradación imperial: una estirpe brutal donde la crueldad, la ambición desmedida y la corrupción moral han sustituido al antiguo honor caballeresco.',
    npcs: [
      { name: 'Erika Von Hellig', role: 'Comandante', image: 'Erika Von Hellig.png', description: 'Comandante de los caballeros Von Hellig y el hacha de la familia, una mujer nacida y criada para la batalla, un monstruo absoluto del campo de batalla cuya sola presencia es sinónimo de la derrota más aplastante para sus enemigos.' }
    ]
  }
];

function Factions() {
  const [selectedFaction, setSelectedFaction] = useState(factionsData[0]);
  const [selectedNpc, setSelectedNpc] = useState(null);

  return (
    <div className="factions-layout">
      <div className="factions-sidebar parchment-container">
        <h2 className="factions-title">Facciones</h2>
        <ul className="factions-list">
          {factionsData.map(faction => (
            <li 
              key={faction.id} 
              className={`faction-item ${selectedFaction.id === faction.id ? 'selected' : ''}`}
              onClick={() => setSelectedFaction(faction)}
            >
              <span className="faction-name">{faction.name}</span>
              {selectedFaction.id === faction.id && <span className="faction-indicator">✦</span>}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="factions-content parchment-container">
        <h2 style={{ fontSize: '2.5rem', color: '#3e2723', marginBottom: '1rem' }}>{selectedFaction.name}</h2>
        <blockquote className="faction-quote">
          {selectedFaction.quote}
        </blockquote>
        <p className="faction-desc">{selectedFaction.description}</p>
        
        <div className="divider"></div>

        <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#5c3a21' }}>
          {selectedFaction.npcs.length > 0 ? 'Miembros Notables' : 'Aún no hay miembros conocidos registrados.'}
        </h3>
        
        {selectedFaction.npcs.length > 0 && (
          <div className="npc-grid">
            {selectedFaction.npcs.map((npc, idx) => (
              <div 
                key={idx} 
                className="npc-card clickable-npc" 
                onClick={() => setSelectedNpc(npc)}
                title={`Ver detalles de ${npc.name}`}
              >
                {npc.image ? (
                  <img src={`/${npc.image}`} alt={npc.name} className="npc-avatar" />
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
              <img src={`/${selectedNpc.image}`} alt={selectedNpc.name} className="npc-modal-avatar" />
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
