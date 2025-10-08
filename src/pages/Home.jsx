import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="home">
      <div className="home1">
        <h2>Welcome To Code Pe Charcha</h2>
        <p>A community to learn, share, and grow in tech while sipping coffee ☕</p>
        <input type="search" name="" id="" placeholder="search videos or roadmaps.."/>
      </div>
      <div className="home2">
        <h2>🚀 Trending Technologies</h2>
        <span>AI | Web3 | Cloud</span>
      </div>
      <div className="home3">
        <h2>🌟 Testimonials</h2>
        <span>“I landed my dream job with these resources!” – Student</span>
      </div>
      <div className="home4">
        <h2>Join the Journey</h2>
        <div className="btn">
          <button><Link to="community">👥 Join Community</Link></button>
          <button ><Link to="videos">📹 Upload Your Video</Link></button>
        </div>
      </div>
    </div>
  )
}

export default Home;