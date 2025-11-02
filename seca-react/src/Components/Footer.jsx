import React from "react";

class Footer extends React.Component {
    render() {
        return (
            <footer className="footer">
                <section className="footer-container">
                    <div className="footer-content">
                        <div className="footer-logo">
                            <img src="img/secaLogga2.svg" alt="Seca Logo" />
                        </div>
                        <div className="footer-info">
                            <h3>Seca Digital Marketing AB</h3>
                            <p>Org nr: 559391-1038</p>
                            <p>Adress: Hermelinsgatan 3A, 972 41 Luleå</p>
                        </div>
                    </div>
                </section>
            </footer>
        )
    }
}

export default Footer;