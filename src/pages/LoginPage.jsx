import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const from = location.state?.from?.pathname || "/todos";

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoggingOn(true);
    setAuthError("");
    try {
      const result = await login(email, password);
      if (!result.success) {
        setAuthError(result.error || "Login failed. Please try again.");
        setIsLoggingOn(false);
      }
      // on success - useEffect handles redirects
    } catch (error) {
      setAuthError("Something went wrong while logging in. Please try again.");
      console.error(error.message);
      setIsLoggingOn(false);
    }
  }

  return (
    <div className="login-div">
      <h5>Login to get started</h5>

      <form onSubmit={handleSubmit} className="login-form">
        {authError && <p className="error-message">{authError}</p>}
        <label htmlFor="email">email</label>
        <input
          id="email"
          type="email"
          maxLength={254}
          value={email}
          required
          onChange={(event) => setEmail(event.target.value)}
        ></input>
        <label htmlFor="password">password</label>
        <input
          id="password"
          value={password}
          type="password"
          maxLength={128}
          required
          onChange={(event) => setPassword(event.target.value)}
        ></input>
        <button type="submit" disabled={isLoggingOn}>
          {isLoggingOn ? "Logging in..." : "Log On"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;