import React from "react";
import Typography from '@mui/material/Typography';

function PokemonTypes({ types }) {
  return (
    <div>
      <Typography variant="subtitle1">Tipos:</Typography>
      <ul>
        {types.map((typeObj, idx) => (
          <li key={idx}>{typeObj.type.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default PokemonTypes;
