import tutorials from "../Component/API/db.json"; 


const Tutorials = () => {
  return (
    <main className="tutorials-container">
      <div className="tutorial-header">
        <h1>Tutorials</h1>
        <p>Start learning web development and programming from scratch!</p>
      </div>

      <div className="tutorial-boxes">
        {tutorials.map((item) => (
          <div key={item.id} className="box">
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>Start Learning</button>
            </a>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Tutorials;

