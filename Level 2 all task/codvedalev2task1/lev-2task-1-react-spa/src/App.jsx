import {useContext} from "react";
import { ThemeContext } from "./context/ThemeContext.jsx";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>
      

    <Footer />



    </BrowserRouter>
    </div>
  );
}

export default App;