import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { useNavigate } from 'react-router-dom';

function PokemonDetail({ pokemon }) {
  const navigate = useNavigate();

  if (!pokemon) return <div>No hay información disponible.</div>;

  return (
<Card
  sx={{ width: 220, margin: '0.5rem', boxShadow: 4, borderRadius: 3, background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.05)', boxShadow: 8 } }}
>
  <CardActionArea onClick={() => navigate(`/pokemon/${pokemon.name}`)}>
    <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        style={{ width: 100, height: 100,  borderRadius: '50%',  border: '3px solid #90caf9', background: '#fff', marginBottom: '0.5rem'}}
      />
      <Typography
        variant="h6"
        sx={{
          textTransform: 'capitalize', fontWeight: 'bold',color: '#1976d2', letterSpacing: 1,marginBottom: '0.3rem'}}
      >
        {pokemon.name}
      </Typography>
    </CardContent>
  </CardActionArea>
</Card>
  );
}

export default PokemonDetail;
