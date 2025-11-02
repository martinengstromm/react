import React from "react";

export default function Product() {
    return (
        <section className="product">
            <div className="container">
                <h2>Produkt</h2>

                {/* Wrapper för både desktop och mobil */}
                <div className="product-wrapper">
                    {/* Mobil 1 */}
                    <div className="product-item">
                        <img src="img/lur1.svg" alt="Skräddarsydda ads" />
                            <p>Skräddarsydda ads</p>
                            <div className="product-line"></div> 
                            {/* Strecket under */}
                    </div>

                    {/* Mobil 2 */}
                    <div className="product-item">
                        <img src="img/lur2.svg" alt="Progression" />
                            <p>Progression</p>
                            <div className="product-line"></div> 
                            {/* Strecket under */}
                    </div>

                    {/* Mobil 3 */}
                    <div className="product-item">
                        <img src="img/lur3.svg" alt="Resultat" />
                            <p>Resultat</p>
                            <div className="product-line"></div> 
                            {/* Strecket under */}
                    </div>
                </div>

                {/* Ljusblå box för desktop */}
                <div class="product-box">
                    <p>Skräddarsydda ads</p>
                    <p>Progression</p>
                    <p>Resultat</p>
                </div>
            </div>
        </section>
    );
}

