import { useState } from "react";
<<<<<<< HEAD
import { Routes, Route } from "react-router-dom";
=======
>>>>>>> 0e8ee0326b2bdc14cd32536be038a6356894917e
import "./App.css";
import Navbar from "./navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;