import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PokemonList from './components/PokemonList';
import PokemonDetail from './components/PokemonDetail';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(async res => {
        const results = res.data.results;
        try {
          const detailedPokemons = await Promise.all(
            results.map(async (pokemon) => {
              const details = await axios.get(pokemon.url);
              return details.data;
            })
          );
          setPokemons(detailedPokemons);
        } catch (err) {
          setError('Error al obtener detalles de los Pokémon');
        }
        setLoading(false);
      })
      .catch(err => {
        setError('Error al obtener la lista de Pokémon');
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{textAlign:'center',marginTop:'2rem'}}>Cargando Pokédex...</div>;
  if (error) return <div style={{color:'red',textAlign:'center',marginTop:'2rem'}}>{error}</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<PokemonList pokemons={pokemons} />} />
        <Route path="/pokemon/:name" element={<PokemonDetailWrapper pokemons={pokemons} />} />
      </Routes>
    </Router>
  );
}

function PokemonDetailWrapper({ pokemons }) {
  const { name } = useParams();
  const pokemon = pokemons.find(p => p.name === name);
  return pokemon ? <PokemonDetail pokemon={pokemon} /> : <div>Loading...</div>;
}

export default App;