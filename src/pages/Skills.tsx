import './Page.css'

type Skill = { name: string; level: number }

const skills: Skill[] = [
  { name: 'HTML & CSS', level: 60 },
  { name: 'JavaScript', level: 70 },
  { name: 'TypeScript', level: 75 },
  { name: 'React', level: 70 },
  { name: 'Node.js', level: 65 },
  { name: 'MySQL / MongoDB', level: 70 },
  { name: 'Java (OOP)', level: 50 },
  { name: 'Networking (Cisco)', level: 70 },
]


export default function Skills() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Skills</span>
        <h2 className="page-title">
          Tools I work<br />
          <span className="accent">with daily.</span>
        </h2>

        <div className="skills-list">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-row">
              <div className="skill-row-head">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
