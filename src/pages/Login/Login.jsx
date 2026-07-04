import "./Login.css";
import { FaSpotify } from "react-icons/fa";

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-card">

        <h1>🎵 MoodMatch</h1>

        <h2>Welcome Back</h2>

        <p>
          Sign in with Spotify to discover music that matches your mood.
        </p>

        <button className="spotify-login">
          <FaSpotify />
          Continue with Spotify
        </button>

        <p className="signup-text">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>

      </div>
    </div>
  );
};

export default Login;