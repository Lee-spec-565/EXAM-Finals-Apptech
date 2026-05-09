import { Link } from 'react-router-dom'
import './Page.css'


export default function Home() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Welcome</span>
        <h2 className="page-title">
          Crafting clean,<br />
          <span className="accent">modern</span> interfaces.
        </h2>
        <p className="page-text">
          I'm a front-end developer passionate about building responsive, user-friendly web
          applications using React and TypeScript. Explore my work and reach out — let's make
          something great together.
        </p>

        <div className="cta-row">
          <Link to="/portfolio" className="btn-primary">
            View my work
          </Link>
          <Link to="/contact" className="btn-ghost">
            Get in touch →
          </Link>
        </div>
      </div>
    </section>
  )
}
