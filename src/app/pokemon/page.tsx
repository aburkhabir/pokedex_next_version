
import { getPokemons } from "@/services/pokemonService";

export default async function PokemonPage() {
    const pokemons = await getPokemons();

    return (
        <main className="page-container">
            <h1>Les Pokémon</h1>

            <p className="description">
                Découvre les 100 premiers Pokémon du Pokédex.
            </p>

            <div className="pokemon-grid">
                {pokemons.map((pokemon: any) => (
                    <div className="pokemon-card" key={pokemon.id}>
                        <img
                            src={pokemon.sprites.other["official-artwork"].front_default}
                            alt={pokemon.name}
                        />

                        <h2>{pokemon.name}</h2>

                        <p>#{pokemon.id}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
