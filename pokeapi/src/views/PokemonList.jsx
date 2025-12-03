import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function PokemonList() {
    const { pokemons } = useContext(AppContext);
    const [search] = useState("");

    const filteredPokemons = pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="grid grid-cols-4 gap-4 p-4 bg-cyan-100">
                {filteredPokemons.map((pokemon, index) => (
                    <div key={index} className="relative group cursor-pointer overflow-hidden duration-500 w-64 h-80 bg-zinc-800 text-gray-50 p-5">
                        <div className="">
                            <div className="group-hover:scale-110 w-full h-60 bg-blue-400 duration-500">
                                <img
                                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
                                    alt={pokemon.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute w-56 left-0 p-5 -bottom-16 duration-500 group-hover:-translate-y-12">
                                <div className="absolute -z-10 left-0 w-64 h-28 opacity-0 duration-500 group-hover:opacity-50 group-hover:bg-blue-900"></div>
                                <span className="text-xl font-bold">{pokemon.name}</span>
                                <p className="group-hover:opacity-100 w-56 duration-500 opacity-0">
                                    {pokemon.types.join(', ')}
                                </p>
                                <p className="group-hover:opacity-100 w-56 duration-500 opacity-0">
                                    ID: {pokemon.id}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default PokemonList;