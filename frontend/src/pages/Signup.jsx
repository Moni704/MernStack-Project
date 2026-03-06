import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../utils/api";
import "../styles/Signup.css";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState(""); // ✅ category
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // 🔒 VALIDATIONS
    if (!name || !mobile || !password || !category) {
      setError("All fields are required");
      return;
    }

    if (mobile.length !== 10) {
      setError("Mobile number must be 10 digits");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      await api.post("/auth/signup", {
        name,
        mobile,
        password,
        category, // ✅ SENT AS category
      });

      alert("Signup successful. Please login.");

      navigate(`/login${location.search}`);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-box" onSubmit={handleSubmit}>
        <h2>Signup</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Student">Student</option>
          <option value="Graduate">Graduate</option>
          <option value="Working Professional">Working Professional</option>
        </select>

        <button type="submit">Signup</button>

        <p className="login-text">
          Already have an account?{" "}
          <Link to={`/login${location.search}`}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
