export const getPokemon = () => {
    return fetch("https://pokeapi.co/api/v2/pokemon/?limit=151")
        .then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        })
        .then(data => {
            const promises = data.results.map((pokemon, index) => {
                return fetch(pokemon.url)
                    .then(res => res.json())
                    .then(details => ({
                        ...pokemon,
                        id: index + 1,
                        types: details.types.map(typeInfo => typeInfo.type.name),
                    }));
            });
            return Promise.all(promises);
        })
        .catch(err => console.error(err));
}

