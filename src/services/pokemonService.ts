

const API_URL = "https://pokeapi.co/api/v2";

export async function getPokemons() {
    // Récupérer les 100 premiers Pokémon
    const response = await fetch(`${API_URL}/pokemon?limit=100`);

    if (!response.ok) {
        throw new Error("Impossible de récupérer les Pokémon");
    }

    const data = await response.json();

    // Récupérer les détails de chaque Pokémon
    const pokemons = await Promise.all(
        data.results.map(async (pokemon: { name: string; url: string }) => {
            const response = await fetch(pokemon.url);

            if (!response.ok) {
                throw new Error(`Impossible de récupérer ${pokemon.name}`);
            }

            return response.json();
        })
    );

    return pokemons;
}
