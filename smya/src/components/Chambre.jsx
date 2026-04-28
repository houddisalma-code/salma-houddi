import React from 'react';

const Chambre = ({ name, image, price, description }) => (
  <div className="chambre">
    <img src={image} alt={name} style={{ width: 120, height: 80 }} />
    <h4>{name}</h4>
    <p>{description}</p>
    <p><strong>{price}</strong></p>
  </div>
);

export default Chambre;
