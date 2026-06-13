const projects = [
  {
    id: 1,
    title: 'useRef დავალება',
    description: 'თაიმერი, სურათის ზუმი და ვიდეო პლეიერი useRef ჰუკის გამოყენებით',
    github: 'https://github.com/username/useref-project',
    vercel: 'https://useref-project.vercel.app',
    tech: ['React', 'useRef', 'CSS'],
  },
  {
    id: 2,
    title: 'Portfolio Site',
    description: 'პერსონალური პორტფოლიო საიტი React Router-ით',
    github: 'https://github.com/username/portfolio',
    vercel: 'https://portfolio.vercel.app',
    tech: ['React', 'React Router', 'CSS'],
  },
  {
    id: 3,
    title: 'Todo App',
    description: 'სრული Todo აპლიკაცია useState და localStorage-ით',
    github: 'https://github.com/username/todo-app',
    vercel: 'https://todo-app.vercel.app',
    tech: ['React', 'useState', 'localStorage'],
  },
]

function Projects() {
  return (
    <div className="page">
      <h1 className="page-title">ჩემი პროექტები</h1>
      <div className="projects-grid">
        {projects.map(project => (
          <div className="project-card" key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.tech.map(t => (
                <span className="badge" key={t}>{t}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer" className="link-btn github">
                GitHub
              </a>
              <a href={project.vercel} target="_blank" rel="noreferrer" className="link-btn vercel">
                Vercel
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects