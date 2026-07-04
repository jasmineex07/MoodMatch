import "./MoodSelection.css";
import MoodCard from "../../components/MoodCard/MoodCard";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { MoodContext } from "../../context/MoodContext";

const moods = [
  {
    emoji: "😊",
    mood: "Happy",
  },
  {
    emoji: "😍",
    mood: "Love",
  },
  {
    emoji: "😎",
    mood: "Chill",
  },
  {
    emoji: "😢",
    mood: "Sad",
  },
  {
    emoji: "😡",
    mood: "Angry",
  },
  {
    emoji: "😴",
    mood: "Sleepy",
  },
  {
    emoji: "🤩",
    mood: "Excited",
  },
  {
    emoji: "😌",
    mood: "Relaxed",
  },
];

const MoodSelection = () => {
  const navigate = useNavigate();

  const { setSelectedMood } = useContext(MoodContext);

  const handleMoodClick = (mood) => {
    setSelectedMood(mood);
    navigate("/playlist");
  };

  return (
    <div className="mood-page">
      <h1>Select Your Mood</h1>

      <p>
        Choose how you're feeling today and let MoodMatch recommend the
        perfect playlist for you.
      </p>

      <div className="mood-grid">
        {moods.map((item) => (
          <MoodCard
            key={item.mood}
            emoji={item.emoji}
            mood={item.mood}
            onClick={() => handleMoodClick(item.mood)}
          />
        ))}
      </div>
    </div>
  );
};

export default MoodSelection;