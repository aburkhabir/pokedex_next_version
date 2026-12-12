
import Link from "next/link";

export default function HomePage() {
    return (
        <main>
            <section className="hero">
                <div className="hero-content">
                    <p className="subtitle">
                        BIENVENUE DANS LE MONDE POKÉMON
                    </p>

                    <h1>
                        Explore le monde des
                        <span> Pokémon.</span>
                    </h1>

                    <p className="description">
                        Découvre des centaines de Pokémon, leurs capacités,
                        leurs types et leurs caractéristiques.
                    </p>

                    <Link href="/pokemon" className="button">
                        Découvrir les Pokémon →
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
                        alt="Pikachu"
                    />
                </div>
            </section>
        </main>
    );
}
