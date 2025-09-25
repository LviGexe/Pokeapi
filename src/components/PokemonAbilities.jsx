import React from "react";
import Typography from '@mui/material/Typography';

function PokemonAbilities({ abilities }) {
  return (
    <div>
      <Typography variant="subtitle1">Habilidades:</Typography>
      <ul>
        {abilities.map((abilityObj, idx) => (
          <li key={idx}>{abilityObj.ability.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default PokemonAbilities;
