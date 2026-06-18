import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <a href="#home" className="logo">
          Sriman K
      </a>

      <ul>
          <li>
                <a href="#about">About</a>
          </li>        
          <li>
                <a href="#skills">Skills</a>
          </li>
          <li>
                <a href="#education">Education</a>
          </li>
            <li>
                <a href="#contact">Contact</a>
            </li>
      </ul>
    </nav>
  );
}

export default Navbar;