import React from "react";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Results from "../Components/Results";
import Product from "../Components/Product";
import ContactForm from "../Components/ContactForm";
import Video from "../Components/Video";
import Contact from "../Components/Contact";

class Home extends React.Component {
    render() {
        return (
            <>
              <Hero />
              <About />
              <Results />
              <Product />
              <ContactForm />
              <Video />
              <Contact />
            </>
        )
    }
}

export default Home;