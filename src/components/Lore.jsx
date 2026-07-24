import React from 'react';

function Lore() {
  return (
    <div className="parchment-content-inner">
      <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: '#5c3a21' }}>El Camino de la Santa</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.15rem', lineHeight: '1.9', color: '#3e2723' }}>
        <p>
          <span style={{ fontSize: '3rem', fontFamily: 'var(--font-title)', color: '#8b5a2b', float: 'left', lineHeight: '0.8', paddingRight: '10px' }}>A</span>ño del Señor 1225, tricentésimo vigésimo aniversario desde la gloriosa unificación germánica.
        </p>
        <p>
          El Sacro Imperio Romano Germánico, tierra consagrada por la gracia divina y gobernada antaño por soberanos de inmortal memoria, yace hoy corrompido en sus cimientos. La ponzoña del tiempo ha marchitado su sagrada grandeza, extendiéndose desde los más encumbrados sitiales del poder hasta los fangosos callejones donde medran los pordioseros. Monarquías y alianzas han surgido y perecido, sumiendo a la augusta nación en el abismo de la discordia.
        </p>
        <p>
          Desde su trono de hierro, el Gran Emperador Augusto Zu Germinus se aferra al cetro con mano implacable, sostenido por las bayonetas del ejército imperial y el temido poder militar de la casa ducal Von Hellig. Sin embargo, el clamor del pueblo oprimido ha roto el silencio de los campos: facciones rebeldes se alzan en armas desafiando la autoridad imperial. A su vez, la Santa Iglesia, si bien profesa lealtad al trono desde sus altas jerarquías, muestra profundas fracturas en su clero secular y regular, mientras que las insurrecciones de los desheredados y esclavos arrastran al imperio hacia la noche más oscura del caos.
        </p>
        <p>
          Mas es en estas horas de amargura y desolación cuando la Providencia ha decidido intervenir. Una emisaria del Altísimo, alma de noble alcurnia pero de espíritu y vida humildes, ha descendido sobre estas tierras con el sello de la gracia divina y un mandato inexorable: purgar a la nación de la podredumbre que devora sus entrañas.
        </p>
        <p>
          ¿Logrará la doncella coronar su sagrada encomienda, o sucumbirá ante la bota tiránica del soberano y sus maquinaciones? Tan solo el juicio de los cielos y el filo del acero habrán de dictar sentencia.
        </p>
      </div>
    </div>
  );
}

export default Lore;
