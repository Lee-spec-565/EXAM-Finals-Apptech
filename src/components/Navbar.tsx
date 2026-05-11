import { NavLink, useNavigate } from 'react-router-dom'


export default function Menubar() {
  const navigate = useNavigate()

  return (
    
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About me
          </NavLink>
        </li>
        <li>
          <NavLink to="/skills" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Skills
          </NavLink>
        </li>
        <li>
          <NavLink to="/portfolio" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Portfolio
          </NavLink>
        </li>
      </ul>

      <button className="contact-btn" onClick={() => navigate('/contact')}>
        CONTACT ME
      </button>
    </nav>
  )
}

