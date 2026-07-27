import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import ProgressBar from "./components/ProgressBar";

function App() {
  return (
    <>
    <ProgressBar />
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <ScrollTop />
    </>
  );
}

export default App;