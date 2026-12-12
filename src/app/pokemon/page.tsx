
"use client";

import { useEffect, useState } from "react";
import { getPokemons } from "@/services/pokemonService";

export default function PokemonPage() {

    const [pokemons, setPokemons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Exécuter le fetch au chargement du composant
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

    // Affichage pendant le chargement
    if (loading) {
        return <p>Chargement des Pokémon...</p>;
    }

    // Affichage en cas d'erreur
    if (error) {
        return <p>{error}</p>;
    }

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
