"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link href="/" className="logo">
                <span className="logo-icon">◉</span>
                Poke<span>Dex</span>
            </Link>

            <div className="nav-links">
                <Link href="/">Accueil</Link>
                <Link href="/pokemon">Pokémon</Link>
                <Link href="/apropos">À propos</Link>
            </div>

            <Link href="/pokemon" className="nav-button">
                Explorer
            </Link>
        </nav>
    );
}