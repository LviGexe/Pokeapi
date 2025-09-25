import React from "react";
import Typography from '@mui/material/Typography';

function PokemonMoves({ moves }) {
  return (
    <div>
      <Typography variant="subtitle1">Movimientos:</Typography>
      <ul>
        {moves.slice(0, 5).map((moveObj, idx) => (
          <li key={idx}>{moveObj.move.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default PokemonMoves;
