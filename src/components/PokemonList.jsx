import React from 'react';
import PokemonCard from './PokemonCard';

function PokemonList({ pokemons }) {
  if (!pokemons || pokemons.length === 0) {
    return <div style={{textAlign:'center',marginTop:'2rem'}}>No hay Pokémon para mostrar.</div>;
  }
  return (
    <div style={{display:'flex',flexWrap:'wrap',gap:'1rem',justifyContent:'center',marginTop:'2rem'}}>
      {pokemons.map(pokemon => (
        <PokemonCard key={pokemon.name} pokemon={pokemon} />
      ))}
    </div>
  );
}

export default PokemonList;