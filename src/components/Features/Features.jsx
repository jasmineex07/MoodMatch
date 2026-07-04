import "./Features.css";
import {
  FaSpotify,
  FaHeart,
  FaChartLine,
  FaSmile,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaSpotify />,
      title: "Spotify Integration",
      description:
        "Connect your Spotify account to receive personalized music recommendations.",
    },
    {
      icon: <FaSmile />,
      title: "Mood Detection",
      description:
        "Choose your mood using emojis and instantly discover matching playlists.",
    },
    {
      icon: <FaHeart />,
      title: "Save Favorites",
      description:
        "Save your favorite songs and playlists to enjoy them anytime.",
    },
    {
      icon: <FaChartLine />,
      title: "Listening Analytics",
      description:
        "Track your listening habits and discover trends in your music taste.",
    },
  ];

  return (
    <section className="features">
      <h2>Why Choose MoodMatch?</h2>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;