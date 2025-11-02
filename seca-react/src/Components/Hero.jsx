import React from "react";


export default function Hero() {
    return (
        <section className="hero">
            <img src="img/framsidabakgrund.svg" alt="Bakgrund" className="hero-background" />

                <div class="hero-container">
                    {/* Vänster: Logotyp */}
                    <div className="hero-left">
                        <img src="img/secalogotyp1.svg" alt="Seca Logo" className="hero-logo" />
                    </div>

                    {/* Höger: Text */}
                    <div className="hero-right">
                        <h1>SECA</h1>
                        <p className="subtitle">Digital Marketing</p>
                        <h2>Komplett lösning för din<br /> träningsanläggning</h2>
                    </div>
                </div>
        </section>
    );
}
