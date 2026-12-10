import { useState } from "react";
import { Link } from "react-scroll";
import {
  FaHome,
  FaUser,
  FaLaptopCode,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaTimes
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>

      {/* ---------- Mobile Header ---------- */}

      <div className="mobile-header">

        <h2 className="mobile-logo">
          KARTHICK
        </h2>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <FaTimes /> : <FaBars />}

        </button>

      </div>

      {/* ---------- Desktop Sidebar ---------- */}

      <div className="slidebar">

        <div className="slide-position">

          <h2 id="slide-name">
            KARTHICK
          </h2>

        </div>

        <ul className="nav-links">

          <li>

            <Link
              to="Home"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              <FaHome className="icons" />
              Home
            </Link>

            <Link
              to="About"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              <FaUser className="icons" />
              About
            </Link>

            <Link
              to="Skills"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              <FaLaptopCode className="icons" />
              Skills
            </Link>

            <Link
              to="Project"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              <FaProjectDiagram className="icons" />
              Projects
            </Link>

            <Link
              to="Contact"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              <FaEnvelope className="icons" />
              Get In Touch
            </Link>

          </li>

        </ul>

        <button className="cv-btn">

          <a href="/esai-karthick-resume.pdf" download="esai-karthick-resume.pdf">

            Download CV

          </a>

        </button>

      </div>

      {/* ---------- Mobile Menu ---------- */}

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>

        <Link
          to="Home"
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="About"
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          About
        </Link>

        <Link
          to="Skills"
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          Skills
        </Link>

        <Link
          to="Project"
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          Projects
        </Link>

        <Link
          to="Contact"
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          Get In Touch
        </Link>

        <a
          href="/esai-karthick-resume.pdf"
          download="esai-karthick-resume.pdf"
          onClick={closeMenu}
        >
          Download CV
        </a>

      </div>

      {/* ---------- Overlay ---------- */}

      {menuOpen && (

        <div
          className="overlay"
          onClick={closeMenu}
        ></div>

      )}

    </>
  );
}

export default Sidebar;