import './Page.css'

type Project = {
  title: string
  description: string
  tags: string[]
  link: string
}

const projects: Project[] = [
  {
    title: 'MG Lab 4',
    description: 'Web development laboratory project showcasing front-end implementation.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://lee-spec-565.github.io/MG_LAB4_LING-O/',
  },
  {
    title: 'MG Lab 5',
    description: 'Continuation of the MG lab series focusing on advanced web concepts.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://lee-spec-565.github.io/MG_Lab-5/',
  },
  {
    title: 'APTECH FG Lab 2',
    description: 'Applications development lab covering front-end fundamentals.',
    tags: ['React', 'Web Dev'],
    link: 'https://lee-spec-565.github.io/APTECH-FG-LAB-2-Ling-o/',
  },
  {
    title: 'APTECH FG Lab 3',
    description: 'Applications development lab building on previous concepts.',
    tags: ['React', 'Web Dev'],
    link: 'https://lee-spec-565.github.io/APTECH-FG-LAB-3-Ling-o/',
  },
  {
    title: 'Flab1',
    description: 'Applications development lab building on previous concepts.',
    tags: ['React', 'Web Dev', 'MongoDB', 'API' ],
    link: ' https://lee-spec-565.github.io/Flab1/',
  },

  {
    title: 'Second-Sem-MID-LAB3',
    description: 'Applications development lab building on previous concepts.',
    tags: ['React', 'Web Dev' ],
    link: ' https://lee-spec-565.github.io/Second-Sem-MID-LAB3/',
  },
  {
    title: 'UNIT1_LESSON_A_LING-O',
    description: 'Applications development lab building on previous concepts.',
    tags: ['React', 'Web Dev' ],
    link: ' https://lee-spec-565.github.io/UNIT1_LESSON_A_LING-O/',
  },
]


export default function Portfolio() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Portfolio</span>
        <h2 className="page-title">
          Selected<br />
          <span className="accent">projects.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <div className="project-thumb">
                <span className="project-thumb-letter">{project.title.charAt(0)}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}