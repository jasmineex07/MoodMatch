import "./Hero.css";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Music That
          <br />
          Matches Your Mood 🎵
        </h1>

        <p>
          Discover personalized Spotify playlists based on your emotions.
          Choose your mood and let MoodMatch recommend the perfect songs
          for every moment.
        </p>

        <button
          className="hero-btn"
          onClick={() => navigate("/mood")}
        >
          Get Started
        </button>

        <div className="emoji-row">
          <span>😊</span>
          <span>😍</span>
          <span>😎</span>
          <span>😢</span>
          <span>😴</span>
          <span>🤩</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;