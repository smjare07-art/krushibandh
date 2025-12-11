import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="KrishiBandh" className="logo" />
      </div>

      <div className="nav-center">
        <a href="#">About us</a>
        <a href="#">product</a>
        <a href="#">contact</a>
        <a href="#">Blog</a>
      </div>

      <div className="nav-right">
        <button className="btn-outline">login</button>
        <button className="btn-fill">sing in</button>
      </div>
    </nav>
  );
}
