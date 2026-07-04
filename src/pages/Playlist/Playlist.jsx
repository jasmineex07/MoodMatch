import "./Playlist.css";
import { useContext, useEffect, useState, useRef } from "react";
import { MoodContext } from "../../context/MoodContext";
import { useNavigate } from "react-router-dom";
import { FaPlay, FaPause, FaSpotify, FaArrowLeft } from "react-icons/fa";

const Playlist = () => {
  const { selectedMood } = useContext(MoodContext);
  const navigate = useNavigate();
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPlayingId, setCurrentPlayingId] = useState(null);
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (!selectedMood) {
      // If no mood is selected, redirect back to mood selection page
      navigate("/mood");
      return;
    }

    const fetchTracks = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `http://localhost:5001/api/recommendations?mood=${encodeURIComponent(
            selectedMood
          )}`
        );
        const data = await response.json();
        
        if (data.success) {
          setTracks(data.tracks);
        } else {
          setError(data.error || "Failed to fetch tracks");
        }
      } catch (err) {
        console.error("Error fetching tracks:", err);
        setError("Unable to connect to the backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchTracks();
  }, [selectedMood, navigate]);

  // Audio control handler
  const handlePlayPause = (trackId, previewUrl) => {
    if (!previewUrl) return;

    if (currentPlayingId === trackId) {
      audioRef.current.pause();
      setCurrentPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioRef.current = new Audio(previewUrl);
      audioRef.current.play();
      setCurrentPlayingId(trackId);

      // Reset play status when preview finishes
      audioRef.current.onended = () => {
        setCurrentPlayingId(null);
      };
    }
  };

  // Clean up audio when leaving page
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div className="playlist-page">
      {/* Hidden audio element tag is not strictly needed since we use JS Audio, but good to clean up */}
      
      <div className="playlist-container">
        <button className="back-btn" onClick={() => navigate("/mood")}>
          <FaArrowLeft /> Change Mood
        </button>

        <header className="playlist-header">
          <h1>🎵 Your Mood Playlist</h1>
          <p className="subtitle">
            Curated tracks for when you feel <span className="mood-tag">{selectedMood}</span>
          </p>
        </header>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching the perfect tracks for you...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p className="error-message">⚠️ {error}</p>
            <p className="error-hint">Make sure your backend server is running in the terminal!</p>
            <button className="retry-btn" onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && tracks.length === 0 && (
          <p className="no-tracks">No tracks found. Try selecting another mood!</p>
        )}

        {!loading && !error && tracks.length > 0 && (
          <div className="tracks-grid">
            {tracks.map((track) => (
              <div key={track.id} className="track-card">
                <div className="album-art-container">
                  <img
                    src={track.image_url}
                    alt={track.album}
                    className="album-art"
                  />
                  {track.preview_url && (
                    <button
                      className={`play-overlay-btn ${
                        currentPlayingId === track.id ? "playing" : ""
                      }`}
                      onClick={() => handlePlayPause(track.id, track.preview_url)}
                      title={currentPlayingId === track.id ? "Pause Preview" : "Play Preview"}
                    >
                      {currentPlayingId === track.id ? (
                        <FaPause className="play-icon" />
                      ) : (
                        <FaPlay className="play-icon" />
                      )}
                    </button>
                  )}
                </div>

                <div className="track-info">
                  <h3 className="track-title" title={track.name}>
                    {track.name}
                  </h3>
                  <p className="track-artist">{track.artist}</p>
                  <p className="track-album">{track.album}</p>
                </div>

                <div className="track-actions">
                  {track.preview_url ? (
                    <button
                      className={`preview-btn ${
                        currentPlayingId === track.id ? "playing" : ""
                      }`}
                      onClick={() => handlePlayPause(track.id, track.preview_url)}
                    >
                      {currentPlayingId === track.id ? "Pause Preview" : "Quick Listen"}
                    </button>
                  ) : (
                    <button className="preview-btn disabled" disabled>
                      No Preview
                    </button>
                  )}

                  {track.spotify_url && (
                    <a
                      href={track.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spotify-link-btn"
                    >
                      <FaSpotify /> Open Spotify
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Playlist;