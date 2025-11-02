import React from "react";


export default function Contact() {
    return (
    <section className="contact-section">
        {/*Bakgrundsbild*/}
        <div className="contact-background">
            <img src="img/framsidabakgrund.svg" alt="Bakgrundsbild" />
        </div>

        {/*Kontaktinnehåll*/}
        <div className="contact-container">
            {/*Erik Björnfot*/}
            <div className="contact-card">
                <h3>Erik Björnfot</h3>
                <p>Vice VD</p>
                <p>Meta ads manager</p>
                <p><strong>Telefon:</strong> <br />070-347 60 03</p>
                <p><strong>E-post:</strong> <br /> 
                    <a href="mailto:erik.bjornfot@secamarketing.se" class="email">erik.bjornfot@secamarketing.se</a>
                </p>
            </div>

            {/*Simon Kenttälä*/}
            <div className="contact-card">
                <h3>Simon Kenttälä</h3>
                <p>VD</p>
                <p>Ekonomiansvarig</p>
                <p><strong>Telefon:</strong> <br />026-560 96 67</p>
                <p><strong>E-post:</strong> <br /> 
                    <a href="mailto:info@secamarketing.se" class="email">info@secamarketing.se</a>
                </p>
            </div>

            {/*Andrea Pelleriti*/}
            <div className="contact-card">
                <h3>Andrea Pelleriti</h3>
                <p>Styrelseledamot</p>
                <p>Systemansvarig</p>
                <p><strong>Telefon:</strong> <br />026-669 80 23</p>
                <p><strong>E-post:</strong> <br /> 
                    <a href="mailto:andrea.pelleriti@secamarketing.se" class="email">andrea.pelleriti@secamarketing.se</a>
                </p>
            </div>
        </div>
    </section>
    );
}
