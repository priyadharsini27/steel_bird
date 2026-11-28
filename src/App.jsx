import Navbar from "./components/NavBar.jsx";

import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import WhyChooseUs from "./components/Whychooseus.jsx";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
           <Projects />
               <WhyChooseUs />
        <Contact />
      </main>
         <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
