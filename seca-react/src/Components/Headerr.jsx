import React, { useState } from "react";


export default function Header() {

    const [toast, setToast] = useState(null);

    const showToast = (msg = "Hello, React!") => {
    setToast(msg); // visar toasten
    };

        return (
            <header>
                <div className="container">
                    {/* Sociala ikoner till vänster */}
                    <div className="social-icons">
                        <a href="https://www.facebook.com/Secamarketing">
                            <img src="img/fb.svg" alt="Facebook" /></a>
                        <a href="https://www.instagram.com/seca.marketing/">
                            <img src="img/ig.svg" alt="Instagram" /></a>
                    </div>

                    {/* Logotyp i mitten*/}
                    <h1 className="logo">Seca</h1>

                    {/* Ny div för knappen och kontakt */}
                    <div className="header-right">
                        {/* Knapp för att visa meddelande */}
                        <button onClick={() => showToast()} className="message-button">
                        Show Message
                        </button>

                         {toast && (
                            <div className="toast" role="status" aria-live="polite">
                                <span>{toast}</span>
                                <button
                                    className="toast-close"
                                    onClick={() => setToast(null)}
                                    aria-label="Stäng meddelande"
                                >
                                x
                                </button>
                            </div>
                        )}

                        <div className="contact">
                            <p className="marketing-text">Marketing</p>
                            <a href="mailto:info@secamarketing.se" className="email">
                            <img src="img/icon.svg" alt="Mail-ikon" className="mail-icon" />
                                info@secamarketing.se
                            </a>
                        </div>
                    </div>
                </div>
            </header>
        );
    }

