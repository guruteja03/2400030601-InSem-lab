import './App.css'

function App() {
  return (
    <div className="container">
      <header>
        <h1>My Portfolio</h1>
        <p>Hi, I'm <strong>Vedulla Guruteja</strong> — a student in KL University  passionate about web development.</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am currently studying Computer Science Engineering in kl university. I enjoy learning HTML, CSS, and JavaScript to build creative web projects. 
          This portfolio shows some of the work I’ve done as part of my in sem lab work  and practice.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>

        <div className="project-grid">
          <div className="project-card">
            <h3>Project 1: Water level Monitoring </h3>
            <p>an iot project i have created to check water level .</p>
          </div>

          <div className="project-card">
            <h3>Project 2: Weather App</h3>
            <p>Displays live weather data using an online API and responsive design.</p>
          </div>

          <div className="project-card">
            <h3>Project 3: Portfolio Website</h3>
            <p>This project itself — built with React and styled using CSS Flexbox.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>Contact: <a href="vedullaguruteja3@gmail.com">vedullaguruteja3@gmail.com</a></p>
        <p>© 2025 Vedulla Guruteja| Student Portfolio</p>
      </footer>
    </div>
  )
}

export default App
