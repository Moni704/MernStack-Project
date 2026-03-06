import { useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/api";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    mobile: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.mobile || !form.password) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await api.post(
        "/auth/login",
        {
          mobile: form.mobile,
          password: form.password,
        }
      );

      // ✅ USE AUTHCONTEXT LOGIN
      login(res.data.user, res.data.token);

      /* ===============================
         🔁 REDIRECT HANDLING
      ================================ */
      // Check for redirect query parameter
      const params = new URLSearchParams(location.search);
      const redirectUrl = params.get("redirect");

      if (redirectUrl) {
        // Redirect to the original page
        navigate(redirectUrl);
        return;
      }

      /* ===============================
         🎯 NORMAL ROLE BASED REDIRECT
      ================================ */
      if (res.data.user.category === "Institute") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit">Login</button>


        <p className="signup-text">
          Don’t have an account?{" "}
          <Link to={`/signup${location.search}`}>
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
