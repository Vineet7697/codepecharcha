

const Courses = () => {
  return (
    <main >
        <div className="course">
            <h1 >📚 Our Courses</h1>
        <p>Explore our curated programming courses to boost your skills and career.</p>
        </div>
        <div className="box-courses">
            <div className="fronted">
            <h3>Frontend Development</h3>
            <p>Learn HTML, CSS, and JavaScript to build modern web interfaces.</p>
             <a href="">View More</a>
        </div>
        <div className="backend">
            <h3>Backend Development</h3>
            <p>Master Node.js, Express.js, and databases to create robust server applications.</p>
             <a href="">View More</a>
        </div>
        <div className="data-structure">
            <h3>Data Structures & Algorithms</h3>
            <p>Learn essential DS & Algo concepts for coding interviews and problem solving.</p>
            <a href="">View More</a>
        </div>
        </div>
    </main>
  )
}

export default Courses