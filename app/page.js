import ThemeToggle from "./ThemeToggle";
import { profile, projects, experience, skills } from "./data";

export default function Home() {
  return (
    <main>
      <nav>
        <span className="name">{profile.name}</span>
        <span>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </span>
      </nav>

      <header>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>
      </header>

      <section id="work">
        <h2>Selected work</h2>
        {projects.map((p) => (
          <div className="item" key={p.title}>
            <div className="row">
              <span className="title">{p.title}</span>
              <span className="meta">{p.period}</span>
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
          </div>
        ))}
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

      <section id="contact">
        <h2>Contact</h2>
        <p>
          Open to React and Node.js roles. The easiest way to reach me is by
          email.
        </p>
        <div className="links">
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

      <footer>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  );
}
