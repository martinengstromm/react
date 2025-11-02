import React from "react";



export default function About() {
    return (
        <section className="about">
            <div className="about-container">
                {/*Vänster kolumn - Text */}
                <div className="about-text">
                    <h2>Om oss</h2>
                    <p>
                        Vi är Seca, ett digitalt marknadsföringsföretag med rötter från Luleå som hjälper gym och
                        träningsanläggningar att växa genom att hitta nya medlemmar.
                    </p>
                    <p>
                        Med erfarenhet från över 300 anläggningar skapar vi resultatinriktade kampanjer på plattformar som
                        Facebook, Instagram och Google.
                    </p>
                    <p>
                        Vår styrka ligger i att skräddarsy lösningar som möter varje anläggnings unika behov. Tillsammans
                        hjälper vi er att nå nästa nivå.
                    </p>
                </div>

                {/* Höger kolumn - Telefonbild */}
                <div className="about-image">
                    <img src="img/omOssBild.svg" alt="Telefonbild" />
                </div>
            </div>

            {/* Horisontell linje längst ner */}
            <div class="about-line"></div>
        </section>
    );
}