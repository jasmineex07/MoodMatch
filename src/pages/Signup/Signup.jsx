import "./Signup.css";
import { FaSpotify } from "react-icons/fa";

const Signup = () => {
  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>🎵 MoodMatch</h1>

        <h2>Create Your Account</h2>

        <p>
          Join MoodMatch and discover playlists that perfectly match your mood.
        </p>

        <button className="spotify-signup">
          <FaSpotify />
          Sign Up with Spotify
        </button>

        <p className="login-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;