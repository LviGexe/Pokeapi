import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

function PokemonCard({ pokemon }) {
  const navigate = useNavigate();
  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/pokemon/${pokemon.name}`)}>
        <CardContent>
          <Typography variant="h5">{pokemon.name}</Typography>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default PokemonCard;