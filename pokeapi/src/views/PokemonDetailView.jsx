import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function PokemonDetailView() {
    const { id } = useParams();
    const { pokemons } = useContext(AppContext);
    const pokemon = pokemons.find(pokemon => pokemon.id === parseInt(id));

    if (!pokemon) {
        return <>
            <div className="bg-red-600 my-7 font-extrabold text-6xl">Pokemon no encontrado</div> 
        </>;
    }

    return (
        <div className="my-7 w-2xl mx-auto text-2x uppercase"> 
            <div className="pokemon-detail bg-emerald-600 border-2 items-center justify-center flex flex-col p-4">
            <h1>{pokemon.name}</h1>
            <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`} 
                alt={pokemon.name} 
                className="w-70 h-70"/>
            <p className="font-bold text-2x">Tipos: {pokemon.types.join(', ')}</p>
            <p className="font-bold text-2x">ID: {pokemon.id}</p>
            </div>
        </div>
        
    );
}

export default PokemonDetailView;
