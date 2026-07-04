import "./MoodCard.css";

const MoodCard = ({ emoji, mood, onClick }) => {
  return (
    <div className="mood-card" onClick={onClick}>
      <div className="mood-emoji">{emoji}</div>

      <h3>{mood}</h3>
    </div>
  );
};

export default MoodCard;