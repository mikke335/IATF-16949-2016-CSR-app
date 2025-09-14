import React from 'react';
import { useParams } from 'react-router-dom';

const Clausula = () => {
  const { numero } = useParams();
  return (
    <div>
      <h3>Cláusula {numero}</h3>
      <p>Aquí se mostrarán los requisitos y CSR correspondientes.</p>
    </div>
  );
};

export default Clausula;