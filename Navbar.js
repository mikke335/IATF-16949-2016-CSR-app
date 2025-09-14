import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const clausulas = [4, 5, 6, 7, 8, 9, 10];
  return (
    <nav>
      <h2>Auditoría IATF 16949:2016 + CSR</h2>
      <ul>
        {clausulas.map(num => (
          <li key={num}>
            <Link to={`/clausula/${num}`}>Cláusula {num}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;