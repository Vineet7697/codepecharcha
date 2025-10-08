import { Link } from "react-router-dom";
import { FaInstagram, FaYoutube, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footers = () => {
  return (
    <>
      <footer>
        <div className="footer-about">
          <h1>About us</h1>
          <p>
            Code Pe Charcha ☕ is a community for developers, learners, <br />{" "}
            and tech enthusiasts to learn, share, and grow together.
          </p>
        </div>
        <div className="footer-link">
          <h1>Quick Links</h1>
          <Link to="home">Home</Link>
          <Link to="courses">Courses</Link>
          <Link to="Tutorials">Tutorials</Link>
          <Link to="blog">Blog</Link>
          <Link to="notes">Notes</Link>
          <Link to="books">Books</Link>
          <Link to="community">Community</Link>
          <Link to="roadmaps">Roadmaps</Link>
        </div>
        <div className="footer-connection">
          <h1>Connect With Us</h1>
          {/* Instagram */}
          <a
            href="https://www.instagram.com/codepe_charcha/?utm_source=qr&igsh=ZHFudzRkbTQ3bzU2#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            <FaInstagram className="icon1" /> Instagram
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/@codepecharch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 hover:text-red-800 transition-colors"
          >
            <FaYoutube className="icon2" /> Youtube
          </a>

          {/* WhatsApp */}
          <a
            href="https://chat.whatsapp.com/J8zbZeIuuPc9OXsjJ6WEVg?mode=ems_copy_c" // replace with your number
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:text-green-800 transition-colors"
          >
            <FaWhatsapp className="icon3" /> Whatsapp
          </a>
          <a
            href="support@codepecharcha.com" // replace with your own email
            className="text-blue-500 hover:text-blue-700 transition-colors"
          >
            <FaEnvelope className="icon4" /> support@codepecharcha.com
          </a>
        </div>
      </footer>
      <div className="footer2">
        <p>&copy; 2025 Code Pe Charcha. All Rights Reserved.</p>
      </div>
    </>
  );
};

export default Footers;
