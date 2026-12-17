
"use client";

import { useEffect, useState } from "react";
import { getPokemons } from "@/services/pokemonService";
import PokemonModal from "@/components/PokemonModal";

export default function PokemonPage() {

    const [pokemons, setPokemons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedPokemon, setSelectedPokemon] = useState<any>(null);

    // État de la recherche
    const [search, setSearch] = useState("");

    useEffect(() => {

        const fetchPokemons = async () => {
            try {
                const data = await getPokemons();
                setPokemons(data);
            } catch (err) {
                setError("Impossible de charger les Pokémon.");
            } finally {
                setLoading(false);
            }
        };

        fetchPokemons();

    }, []);


    const filteredPokemons = pokemons.filter((pokemon) => {

        const name = pokemon.name.toLowerCase();
        const id = String(pokemon.id);

        return (
            name.includes(search.toLowerCase().trim()) ||
            id.includes(search.trim())
        );
    });

    if (loading) {
        return <p>Chargement des Pokémon...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <main className="page-container">

            <h1>Les Pokémon</h1>

            <p className="description">
                Découvre les 100 premiers Pokémon du Pokédex.
            </p>


            <div className="search-container">

                <input
                    type="text"
                    placeholder="Rechercher un Pokémon..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pokemon-search"
                />

                <span>🔍</span>

            </div>

            <p className="search-result">
                {filteredPokemons.length} Pokémon trouvé(s)
            </p>

            <div className="pokemon-grid">

                {filteredPokemons.map((pokemon: any) => (

                    <div
                        className="pokemon-card"
                        key={pokemon.id}
                        onClick={() => setSelectedPokemon(pokemon)}
                    >

                        <img
                            src={pokemon.sprites.other["official-artwork"].front_default}
                            alt={pokemon.name}
                        />

                        <h2>{pokemon.name}</h2>

                        <p>#{pokemon.id}</p>

                    </div>

                ))}

            </div>

            {filteredPokemons.length === 0 && (
                <p className="no-results">
                    Aucun Pokémon trouvé pour « {search} ».
                </p>
            )}

            {/* Modal */}
            <PokemonModal
                pokemon={selectedPokemon}
                onClose={() => setSelectedPokemon(null)}
            />

        </main>
    );
}
