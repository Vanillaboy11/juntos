import { createContext, useState, useEffect } from "react";
import { getPokemon } from "../api";

export const AppContext = createContext();

// eslint-disable-next-line react/prop-types
export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        const pokemonResponse = getPokemon();
        pokemonResponse.then((pokemons) => {
            setPokemons(pokemons);
        });
    }, []);

    return (
        <AppContext.Provider value={{ user, setUser, pokemons }}>
            
            {children}
        </AppContext.Provider>
    );
};
