import { Routes, Route, NavLink } from "react-router-dom";
import Home from "../views/Home";
import PokemonList from "../views/PokemonList";
import PokemonDetailView from "../views/PokemonDetailView";

function PokemonDetail() {

  return (
    
    <div className="Pokemon">
        <div className="grid grid-cols-2 bg-gray-800 text-3xl font-bold text-white gap-4 p-4">

            <div>
                <NavLink to="/">Home</NavLink>
            </div>

            <div>
                <NavLink to="/PokemonList">Pokemon List</NavLink>
            </div>
            
        </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/PokemonList" element={<PokemonList />} />
        <Route path="/Pokemon/:id" element={<PokemonDetailView />} />
      </Routes>
    </div>
  );
}

export default PokemonDetail;