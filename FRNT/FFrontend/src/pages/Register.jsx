
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, UserRound, Eye, EyeOff } from "lucide-react";
import Brand from "../components/Brand";
import { registerUser } from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser({
        name,
        email,
        password,
      });

      alert(data.message);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <Brand />

        <h1>Create an Account</h1>
        <p className="auth-subtitle">
          Join RouteSafe and travel with confidence.
        </p>

        <form onSubmit={handleRegister}>
          <div className="auth-input">
            <UserRound size={20} />
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              required
            />
          </div>

          <div className="auth-input">
            <Mail size={20} />
            <input
              name="email"
              type="email"
              placeholder="Email address"
              required
            />
          </div>

          <div className="auth-input">
            <Lock size={20} />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              minLength={8}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          <div className="auth-input">
            <Lock size={20} />
            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              minLength={8}
              required
            />
          </div>

          <label className="terms">
            <input type="checkbox" required />

            <span>
              I agree to the <a href="#">Terms of Service</a> and
              <a href="#"> Privacy Policy</a>
            </span>
          </label>

          {error && (
            <p style={{ color: "red", fontSize: "14px" }}>
              {error}
            </p>
          )}

          <button className="auth-submit" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-divider">
          <span>or sign up with</span>
        </div>

        <button className="google-button">
          <span className="google-logo">G</span>
          Google
        </button>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Log In</Link>
        </p>
      </div>
    </div>
  );
}
