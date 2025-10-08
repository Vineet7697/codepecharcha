import { Link } from "react-router-dom";
const Headers = () => {
  return (
    <>
      <header>
        <div className="container">
          <nav className="navbar">
            <div className="logoimage">
              <img src="/images/titleLogo.png" alt="Code Pe Charcha Logo" />
              <span>CodePeCharcha</span>
            </div>
            <div className="nav">
              <Link to="home">Home</Link>
              <Link to="courses">Courses</Link>
              <Link to="Tutorials">Tutorials</Link>
              <Link to="blog">Blog</Link>
              <Link to="notes">Notes</Link>
              <Link to="books">Books</Link>
              <Link to="community">Community</Link>
              <Link to="roadmaps">Roadmaps</Link>
            </div>
            <div className="inp-search">
                <input type="search"  placeholder="search...." className="input"/>
                <Link to="login">Login</Link>
              </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Headers;
