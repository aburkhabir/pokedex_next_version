
"use client";

import "../components/PokemonModal.css";

export default function PokemonModal({
                                         pokemon,
                                         onClose
                                     }: {
    pokemon: any;
    onClose: () => void;
}) {

    if (!pokemon) return null;

    const image =
        pokemon.sprites.other["official-artwork"].front_default;

    return (
        <div className="modal-overlay" onClick={onClose}>

            <div
                className="pokemon-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    className="modal-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="modal-header">

                    <p className="pokemon-number">
                        N° {String(pokemon.id).padStart(3, "0")}
                    </p>

                    <h1>{pokemon.name}</h1>

                </div>

                <div className="pokemon-image">
                    <img src={image} alt={pokemon.name} />
                </div>

                <div className="pokemon-types">

                    {pokemon.types.map((item: any) => (
                        <span
                            key={item.type.name}
                            className={`type-badge ${item.type.name}`}
                        >
                            {item.type.name}
                        </span>
                    ))}

                </div>

                <div className="pokemon-info">

                    <div>
                        <span>Taille</span>
                        <strong>{pokemon.height / 10} m</strong>
                    </div>

                    <div>
                        <span>Poids</span>
                        <strong>{pokemon.weight / 10} kg</strong>
                    </div>

                </div>

                <div className="pokemon-stats">

                    <h2>Statistiques</h2>

                    {pokemon.stats.map((stat: any) => (

                        <div
                            className="stat-row"
                            key={stat.stat.name}
                        >

                            <span className="stat-name">
                                {stat.stat.name}
                            </span>

                            <strong>{stat.base_stat}</strong>

                            <div className="stat-bar">
                                <div
                                    className="stat-progress"
                                    style={{
                                        width: `${Math.min(stat.base_stat / 255 * 100, 100)}%`
                                    }}
                                />
                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}
