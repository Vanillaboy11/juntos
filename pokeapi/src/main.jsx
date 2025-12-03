import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { AppProvider } from './Context/AppContext.jsx'
import PokemonDetail from './Components/Pokemons.jsx';
import store from './api/store.js';
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/*" element={<PokemonDetail />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </Provider>
  </StrictMode>
)
