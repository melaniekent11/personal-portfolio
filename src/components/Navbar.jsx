import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <h1 className="logo">Melanie Kenton</h1>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;