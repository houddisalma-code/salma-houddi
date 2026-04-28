import React from 'react';

const Service = ({ name, image }) => (
  <div className="service">
    <img src={image} alt={name} style={{ width: 60, height: 60 }} />
    <p>{name}</p>
  </div>
);

export default Service;
