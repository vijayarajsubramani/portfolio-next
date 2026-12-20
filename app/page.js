import Navbar from "./Navbar";
import Projects from "./Projects";
import { profile, skills, experience, projects, education } from "./data";

export default function Home() {
  return (
    <>
      <Navbar name={profile.name} />
      <main id="top">
        <header className="hero">
          <p className="eyebrow">{profile.stack}</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="lead">{profile.summary}</p>
        </header>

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

        <section id="experience">
          <h2>Experience</h2>
          {experience.map((e) => (
            <div className="item" key={e.company}>
              <div className="row">
                <h3 className="title">{e.role}</h3>
                <span className="meta">{e.period}</span>
              </div>
              <div className="meta">
                {e.company} · {e.location}
              </div>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <Projects projects={projects} />
        </section>

        <section id="education">
          <h2>Education</h2>
          {education.map((e) => (
            <div className="item" key={e.degree}>
              <div className="row">
                <h3 className="title">{e.degree}</h3>
                <span className="meta">{e.period}</span>
              </div>
              <div className="meta">{e.school}</div>
            </div>
          ))}
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <ul className="contact">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:${profile.phone}`}>{profile.phoneLabel}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/vijayarajs
              </a>
            </li>
            <li>
              <span>Location</span>
              <span className="plain">{profile.location}</span>
            </li>
          </ul>
        </section>

        <footer>
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </>
  );
}
