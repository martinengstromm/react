import React from "react";


export default function ContactForm() {
    return (
        <section className="contact-form-section">
            <div className="container">
                <div className="contact-text">
                    <h2>Vill ni ha fler <span class="highlight">medlemmar?</span></h2>
                    <p>Fyll i <span class="highlight">formuläret</span> så berättar vi mer</p>
                </div>
                <div className="form-container">
                    <form action="mailto:info@secamarketing.se" method="post" enctype="text/plain" class="contact-form" />
                    <div className="form-group">
                        <img src="img/accountcircleIkon.svg" alt="Person ikon" />
                        <input type="text" id="firstname" name="firstname" placeholder="Förnamn *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                        <input type="text" id="lastname" name="lastname" placeholder="Efternamn *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                    </div>
                    <div className="form-group">
                        <img src="img/viktIkon.svg" alt="Gym ikon" />
                        <input type="text" id="gymname" name="gymname" placeholder="Namn på ditt gym *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                        <input type="number" id="members" name="members" placeholder="Antal medlemmar *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                    </div>
                    <div className="form-group">
                        <img src="img/mailIkon.svg" alt="Mail ikon" />
                        <input type="email" id="email" name="email" placeholder="E-post *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                        <input type="tel" id="phone" name="phone" placeholder="Telefon *"
                            onFocus={(e) => focusInput(e.target)} onBlur={(e) => blurInput(e.target)} required />
                    </div>
                    <button type="submit" class="submit-button">Skicka</button>
                </div>
            </div>
        </section >
    );
}
