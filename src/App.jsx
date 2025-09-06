import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Favorites from "./pages/Favorites";

export default function App() {
  const [favorites, setFavorites] = useState([]);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home favorites={favorites} setFavorites={setFavorites} />} />
        <Route path="/movie/:id" element={<Details />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} />} />
      </Routes>
    </div>
  );
}
