import { useState } from "react";
import { Link } from "react-router-dom";

import "./Navbar.css";

const lst = [
  {
    id: 1,
    links: "Home",
    path: "/",
  },
  {
    id: 2,
    links: "Riders",
    path: "/Riders",
  },
  {
    id: 3,
    links: "Store",
    path: "/Store",
  },
  {
    id: 4,
    links: "Races",
    path: "/Races",
  },
  {
    id: 5,
    links: "About",
    path: "/About",
  },
];
const Navbar = (props) => {
  const { onsearch } = props;
  const [isMenuOpen, setMenu] = useState(false);
  const [isIcon, setIcon] = useState(false);

  const toggleMenu = () => {
    setMenu((prev) => !prev);
  };
  const togglebtn = () => {
    setIcon((prev) => !prev);
  };

  const search = (event) => {
    onsearch(event.target.value);
  };

  return (
    <nav
      className="Nav-container"
      style={{
        backgroundImage: !isIcon
          ? "linear-gradient(135deg, #cb3d3d 0%, #141414 50%, #090909 100%)"
          : "linear-gradient(360deg, #1a0a0a 0%, #400a0a 100%)",
      }}
    >
      <div className="navbar-header">
        <div className="logo-container">
          <div className="logo">
            <img
              src="https://res.cloudinary.com/dkvjzljuz/image/upload/v1794378019/m_odedga.jpg"
              className="logo-size"
              alt="MotoHub"
            />
          </div>
        </div>

        <div className={`action-buttons${isMenuOpen ? " open" : ""}`}>
          <button type="button" onClick={togglebtn}>
            {isIcon ? (
              <i class="fa-solid fa-moon"></i>
            ) : (
              <i class="fa-solid fa-lightbulb"></i>
            )}
          </button>
          <button type="button">
            <i class="fa-solid fa-cart-shopping"></i>
          </button>
        </div>

        <button
          type="button"
          className="hamburger-button"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <ul className={`list-container${isMenuOpen ? " open" : ""}`}>
                <li><a href="#Home">Home</a></li>

        <li><a href="#Cards">Cards</a></li>
            <li><a href="#Cart">Store</a></li>
                 <li><a href="#Gallery">Gallery</a></li>
                 <li><a href="#Calender">Calender</a></li>

      </ul>

      <div className={`input-container${isMenuOpen ? " open" : ""}`}>
        <div>
          <input type="search" placeholder="Search" onChange={search} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;