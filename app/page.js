import ThemeToggle from "./ThemeToggle";
import { profile, projects, experience, skills } from "./data";

export default function Home() {
  return (
    <main>
      <nav>
        <span className="name">{profile.name}</span>
        <span>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </span>
      </nav>

      <header>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>
      </header>

      <section id="contact">
        <h2>Contact</h2>
        <div className="contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div className="skill-row" key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        {projects.map((p) => (
          <div className="item" key={p.title}>
            <div className="row">
              <span className="title">{p.title}</span>
            </div>
            <p>{p.text}</p>
            <div className="tags">{p.tags.join(" · ")}</div>
          </div>
        ))}
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((e) => (
          <div className="item" key={e.role}>
            <div className="row">
              <span className="title">{e.role}</span>
              <span className="meta">{e.period}</span>
            </div>
            <div className="tags">{e.location}</div>
          </div>
        ))}
      </section>

      <section id="experience">
        <h2>Education</h2>
        <div className="item">
          <div className="row">
            <span className="title">
              B.E., Electronics and Communication Engineering , Anna University,
              Chennai
            </span>
            <span className="meta">April 2019, Percentage: 75 %</span>
          </div>
        </div>
      </section>

      <footer>© {new Date().getFullYear()}</footer>
    </main>
  );
}
