import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2>PokeDex</h2>
                    <p>
                        Découvre le monde fascinant des Pokémon.
                        Explore leurs caractéristiques et leurs capacités.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Navigation</h3>
                    <Link href="/">Accueil</Link>
                    <Link href="/pokemon">Pokémon</Link>
                    <Link href="/about">À propos</Link>
                </div>

                <div className="footer-links">
                    <h3>Ressources</h3>
                    <a href="https://pokeapi.co/" target="_blank">
                        PokéAPI
                    </a>
                    <a href="https://nextjs.org/" target="_blank">
                        Next.js
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 PokeDex. Projet personnel.</p>
                <p>Powered by PokéAPI</p>
            </div>
        </footer>
    );
}