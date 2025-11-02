import React from "react";


export default function Video() {
    return (
        <section className="video-section">
        <div id="stickyVideo" class="video-container">
            <video id="backgroundVideo" class="background-video" controls>
                <source src="img/BoxHandskar.mp4" type="video/mp4" />
                Din webbläsare stödjer inte videouppspelning.
            </video>
        </div>
        <div className="video-placeholder"></div>
    </section>
    );
}
