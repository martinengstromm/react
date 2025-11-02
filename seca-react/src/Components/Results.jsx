import React, { useState, useEffect } from "react";

 const images = [
        "/img/viktBild.svg",
        "/img/resultatbildnrtre.jpg",
        "/img/resultatbildnrfyra.jpg",
    ];

export default function Results() {

    // State: aktuell bild
    const [currentImage, setCurrentImage] = useState(images[0]);

    // Byt bild var 3:e sekund
    useEffect(() => {
        const interval = setInterval(() => {
            const i = Math.floor(Math.random() * images.length);
            setCurrentImage(images[i]);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="results">
            <div className="container">
                {/* Gymbilden */}
                 <div
                className="results-image"
                style={{
                    backgroundImage: `url(${currentImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: 320,        
                }}
                >
                    <img src="img/W4L.svg" alt="Wellned 4 life logotyp" />
                </div>

                {/* Statistikboxen */}
                <div className="results-box">
                    <h3>Sålda årskort</h3>
                    <p><strong>114 stycken</strong></p>

                    <h3>Intäkter</h3>
                    <p><strong>545 832 kr</strong></p>

                    <h3>Tidsperiod</h3>
                    <p><strong>90 dagar</strong></p>

                    {/* Logotyp uppe till höger i boxen */}
                    <img src="img/secalogotyp1.svg" alt="Seca Logotyp" className="results-logo" />
                </div>
            </div>
        </section>
    );
}