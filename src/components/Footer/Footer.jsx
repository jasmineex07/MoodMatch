import "./Footer.css";
import { FaSpotify, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>🎵 MoodMatch</h2>
          <p>
            Discover music that perfectly matches your mood using Spotify and AI.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Connect</h3>

          <div className="social-icons">
            <FaSpotify />
            <FaGithub />
            <FaLinkedin />
            <FaInstagram />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MoodMatch | Built with React + Flask + Spotify API
      </div>
    </footer>
  );
};

export default Footer;