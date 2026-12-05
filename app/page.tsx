import Link from "next/link";

const skills = ["Java", "PHP", "Vue", "JavaScript", "HTML", "CSS", "T-SQL", "Git"];

const projects = [
  {
    title: "CampusFind",
    description: "A university lost-and-found management system for reporting, searching, claiming, and managing campus items.",
    stack: ["Java", "Vue", "T-SQL", "CSS"],
    href: "https://github.com/yonasdese8315-art/campusfind",
  },
  {
    title: "PMS",
    description: "A web project built with PHP and JavaScript, focused on structured data management and responsive interfaces.",
    stack: ["PHP", "JavaScript", "HTML", "CSS"],
    href: "https://github.com/yonasdese8315-art/pms",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav container" aria-label="Main navigation">
        <a className="logo" href="#top">YD<span>.</span></a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a className="navCta" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>

      <section className="hero container" id="top">
        <div className="heroCopy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>Yonas <strong>Dessie</strong></h1>
          <h2>Full-Stack Developer</h2>
          <p className="intro">I build practical, accessible web applications—from responsive interfaces to reliable backend systems.</p>
          <div className="actions">
            <a className="primary" href="#projects">View my work <span>↗</span></a>
            <a className="secondary" href="mailto:yonasdese8315@gmail.com">Email me</a>
          </div>
        </div>
        <div className="codeCard" aria-label="Developer profile">
          <div className="windowBar"><i /><i /><i /><span>portfolio.ts</span></div>
          <pre><code><b>const</b> developer = {`{`}{`\n`}
  name: <em>&quot;Yonas Dessie&quot;</em>,{`\n`}
  role: <em>&quot;Full-Stack Developer&quot;</em>,{`\n`}
  focus: [<em>&quot;Frontend&quot;</em>, <em>&quot;Backend&quot;</em>],{`\n`}
  basedIn: <em>&quot;Ethiopia&quot;</em>{`\n`}{`}`};</code></pre>
        </div>
      </section>

      <section className="section container" id="about">
        <p className="sectionLabel">01 / About</p>
        <div className="aboutGrid">
          <h2>Turning ideas into<br /><strong>working products.</strong></h2>
          <p>I&apos;m a full-stack developer who enjoys solving real problems with clean code and thoughtful design. My work spans Java and PHP backends, modern web interfaces, databases, and the complete development lifecycle.</p>
        </div>
      </section>

      <section className="section container" id="skills">
        <p className="sectionLabel">02 / Skills</p>
        <div className="skillList">{skills.map((skill) => <div key={skill}>{skill}</div>)}</div>
      </section>

      <section className="section container" id="projects">
        <p className="sectionLabel">03 / Selected work</p>
        <div className="projectGrid">
          {projects.map((project, index) => (
            <article className="projectCard" key={project.title}>
              <div className={`projectVisual visual${index + 1}`}><span>0{index + 1}</span></div>
              <div className="projectBody">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <Link href={project.href} target="_blank" rel="noopener noreferrer">View repository <b>↗</b></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact container" id="contact">
        <p className="sectionLabel">04 / Contact</p>
        <h2>Have a project in mind?</h2>
        <p>Let&apos;s create something useful together.</p>
        <a href="mailto:yonasdese8315@gmail.com">yonasdese8315@gmail.com <span>↗</span></a>
      </section>

      <footer className="container">
        <p>© {new Date().getFullYear()} Yonas Dessie</p>
        <a href="https://github.com/yonasdese8315-art" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </footer>
    </main>
  );
}
