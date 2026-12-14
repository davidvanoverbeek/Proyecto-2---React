import { NavLink } from 'react-router-dom'
import { Clapperboard, Home, Search, Heart } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="navbar-logo">
          <Clapperboard size={28} />
          <span>Movie<span className="logo-highlight">Hub</span></span>
        </NavLink>

        <nav className="navbar-links">
          <NavLink to="/" end>
            <Home size={18} />
            Inicio
          </NavLink>

          <NavLink to="/explorar">
            <Search size={18} />
            Explorar
          </NavLink>

          <NavLink to="/favoritos">
            <Heart size={18} />
            Favoritos
          </NavLink>
        </nav>

      </div>
    </header>
  )
}

export default Navbar