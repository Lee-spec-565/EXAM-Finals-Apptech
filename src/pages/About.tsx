import './Page.css'


export default function About() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">About me</span>
        <h2 className="page-title">
          A short story<br />
          <span className="accent">about me.</span>
        </h2>
        <p className="page-text">
          I'm an Information Technology student at the University of Baguio with a strong interest
          in front-end development, UI design, and emerging web technologies. I enjoy turning
          ideas into clean, accessible interfaces and learning new frameworks along the way.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-label">Education</span>
            <span className="info-value">BS Information Technology</span>
            <span className="info-sub">University of Baguio</span>
          </div>
          <div className="info-card">
            <span className="info-label">Location</span>
            <span className="info-value">Baguio City</span>
            <span className="info-sub">Philippines</span>
          </div>
          <div className="info-card">
            <span className="info-label">Focus</span>
            <span className="info-value">React + TypeScript</span>
            <span className="info-sub">Modern web development</span>
          </div>
          <div className="info-card">
            <span className="info-label">Interests</span>
            <span className="info-value">UI/UX, IoT, Networking</span>
            <span className="info-sub">Always learning</span>
          </div>
        </div>
      </div>
    </section>
  )
}
