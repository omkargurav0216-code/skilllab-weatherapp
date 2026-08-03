import React from "react";
import Home from "./components/Home";
import Music from "./components/Music";
import Navbar from "./components/Navbar";
import AuthForm from "./components/Authform";
import About from "./components/About";
import Contact from "./components/Contact";
import "./App.css";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <div className="navbar">
        <Navbar />
      </div>
      <Routes>
        <Route path="/music" element={<Music />} />
        <Route path="/" element={<AuthForm/>} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
