import "../../styles/Landing.css";

import Navbar from "../../components/Navbar/Navbar";
import MoodSelection from "../MoodSelection/MoodSelection";

const Landing = () => {
  return (
    <div className="landing">
      <Navbar />

      <section className="hero">
        <h1>
          Discover Music That
          <br />
          Matches Your Mood 🎵
        </h1>

        <p>
          Choose your mood and let MoodMatch recommend the perfect
          playlist based on how you're feeling.
        </p>

        <MoodSelection />

        <button className="start-btn">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default Landing;