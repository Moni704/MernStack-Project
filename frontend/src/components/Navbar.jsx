import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import billmonLogo from "../assets/billmon-logo.png";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT SIDE */}
      <div className="nav-left">
        <img
          src={billmonLogo}
          alt="BILLMON"
          className="logo"
        />
        <span className="brand">BILLMON</span>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-btn">Login</Link>
            <Link to="/signup" className="nav-btn">Signup</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="nav-btn logout">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
