import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Globe2,
  Mail,
  Menu,
  Network,
  Wrench,
  X,
} from "lucide-react";
import "./style.css";

const projects = [
  {
    n: "01",
    title: "MindMate AI",
    type: "AI · Cognitive Care Platform",
    desc: "A memory-support and cognitive gaming platform designed for elderly users, with caregiver workflows, adaptive difficulty and accessible interactions.",
    stack: ["React", "Vite", "Node.js", "PostgreSQL"],
    tag: "Featured Project",
    url: "https://github.com/Ahmadraja0006/Mind-mate-ai",
  },
  {
    n: "02",
    title: "Two Rails",
    type: "Personal Learning System",
    desc: "A mobile-friendly study tracker that keeps DSA and Full Stack roadmaps organized with expandable learning categories and progress.",
    stack: ["HTML", "CSS", "JavaScript"],
    tag: "Productivity",
    url: "https://github.com",
  },
  {
    n: "03",
    title: "Student Grade Manager",
    type: "Java · OOP Application",
    desc: "Student record management with marks entry, report cards, automated grading, topper identification and class statistics.",
    stack: ["Java", "OOP", "Collections", "File I/O"],
    tag: "Java Project",
    url: "https://github.com",
  },
];

const skillGroups = [
  {
    name: "Programming Languages",
    icon: Code2,
    skills: ["Java", "C", "C++", "Python"],
  },
  {
    name: "Web Development",
    icon: Globe2,
    skills: ["HTML", "CSS", "JavaScript", "Node.js", "React (Learning)"],
  },
  {
    name: "Core Computer Science",
    icon: Database,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    name: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "MySQL"],
  },
];

const nav = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : 0.4 };

  return (
    <div className="app">
      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="Ahmad Raja Ansari, home">
          <span className="brand-mark">A<span>.</span></span>
          <span>AHMAD RAJA ANSARI</span>
        </a>
        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={menuOpen ? "open" : ""}
        >
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={14} />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero wrap">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: reduceMotion ? 0 : 0.08 },
              },
            }}
          >
            <motion.p className="eyebrow" variants={reveal} transition={transition}>
              COMPUTER SCIENCE & ENGINEERING STUDENT
            </motion.p>
            <motion.h1 variants={reveal} transition={transition}>
              Hi, I’m Ahmad Raja Ansari.
            </motion.h1>
            <motion.p className="hero-summary" variants={reveal} transition={transition}>
              I’m a CSE student at Cambridge Institute of Technology, Ranchi,
              building a strong foundation in programming, problem-solving, and
              full-stack development.
            </motion.p>
            <motion.div className="hero-actions" variants={reveal} transition={transition}>
              <a className="button primary" href="#projects">
                View my projects <ArrowUpRight size={16} />
              </a>
              <a
                className="button secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download résumé <Download size={15} />
              </a>
            </motion.div>
            <motion.p className="hero-location" variants={reveal} transition={transition}>
              Ranchi, India <span aria-hidden="true">·</span> Open to internships
            </motion.p>
          </motion.div>
        </section>

        <motion.section
          className="section wrap"
          id="about"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          transition={transition}
        >
          <div className="section-label">01 / ABOUT</div>
          <div className="about-grid">
            <h2>Curious mind.<br /><em>Builder’s mindset.</em></h2>
            <div>
              <p className="body-large">
                I enjoy solving problems and creating useful software—from
                understanding algorithms to building intuitive interfaces.
              </p>
              <p className="body-copy">
                I’m pursuing a B.Tech in Computer Science and Engineering at
                Cambridge Institute of Technology, Ranchi. I’m continuing to
                develop my skills through hands-on projects and coursework.
              </p>
              <div className="stats" aria-label="Portfolio highlights">
                <div><strong>120+</strong><small>LeetCode problems</small></div>
                <div><strong>03</strong><small>Featured projects</small></div>
                <div><strong>2027</strong><small>Expected graduation</small></div>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="section projects-section" id="projects">
          <div className="wrap">
            <motion.div
              className="section-intro"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={transition}
            >
              <div className="section-label">02 / PROJECTS</div>
              <div className="section-heading">
                <h2>Selected <em>work.</em></h2>
                <p>Projects that turn ideas into useful, working software.</p>
              </div>
            </motion.div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <motion.article
                  className="project-card"
                  key={project.n}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{ ...transition, delay: reduceMotion ? 0 : index * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                >
                  <div className="project-top">
                    <span>{project.tag}</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-type">{project.type}</p>
                  <p className="project-description">{project.desc}</p>
                  <div className="tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="skills">
          <motion.div
            className="section-intro"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
          >
            <div className="section-label">03 / SKILLS</div>
            <div className="section-heading">
              <h2>Technical <em>skills.</em></h2>
              <p>Tools and concepts I use and continue to learn.</p>
            </div>
          </motion.div>
          <motion.div
            className="skills-grid"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: reduceMotion ? 0 : 0.08 },
              },
            }}
          >
            {skillGroups.map(({ name, icon: Icon, skills }) => (
              <motion.article
                className="skill-card"
                key={name}
                variants={reveal}
                transition={transition}
                whileHover={reduceMotion ? undefined : { y: -3 }}
              >
                <div className="skill-heading">
                  <motion.span
                    className="skill-icon"
                    whileHover={reduceMotion ? undefined : { rotate: 5, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </motion.span>
                  <h3>{name}</h3>
                </div>
                <ul>
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="section journey" id="journey">
          <motion.div
            className="wrap"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={transition}
          >
            <div className="section-label">04 / JOURNEY</div>
            <div className="section-heading">
              <h2>Education & <em>experience.</em></h2>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <span>2023 — 2027</span>
                <div>
                  <h3>B.Tech · Computer Science & Engineering</h3>
                  <p>Cambridge Institute of Technology, Ranchi · CGPA 7.67</p>
                </div>
              </article>
              <article className="timeline-item">
                <span>JUN — JUL 2025</span>
                <div>
                  <h3>Artificial Intelligence Internship</h3>
                  <p>CodeTech IT Solutions Private Limited</p>
                </div>
              </article>
              <article className="timeline-item">
                <span>APR 2026</span>
                <div>
                  <h3>Introduction to Data Science</h3>
                  <p>Infosys Springboard · Certification</p>
                </div>
              </article>
              <article className="timeline-item">
                <span>2026</span>
                <div>
                  <h3>Team & Community</h3>
                  <p>Debugging challenge participant · Chess competition team coordinator</p>
                </div>
              </article>
            </div>
          </motion.div>
        </section>

        <section className="section wrap contact" id="contact">
          <div className="section-label">05 / CONTACT</div>
          <div className="contact-inner">
            <div>
              <h2>Let’s connect.</h2>
              <p>Open to internships, collaboration, and engineering challenges.</p>
            </div>
            <a className="contact-mail" href="mailto:ahmadraja440006@gmail.com">
              <Mail size={17} /> ahmadraja440006@gmail.com <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="contact-links">
            <a href="https://github.com/Ahmadraja0006" target="_blank" rel="noreferrer">
              <GitBranch size={16} /> GitHub <ExternalLink size={12} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <Network size={16} /> LinkedIn <ExternalLink size={12} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>Ahmad Raja Ansari · Computer Science & Engineering</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
