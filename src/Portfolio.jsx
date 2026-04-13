// src/Portfolio.jsx
import React, { useState, useEffect, useRef } from 'react';
import './Portfolio.css';

const skills = {
  Languages: ['Python', 'Java', 'SQL', 'HTML', 'CSS'],
  'ML / Data': ['Pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'Matplotlib', 'MediaPipe'],
  Tools: ['Git', 'Linux', 'LaTeX', 'OpenCV', 'Jupyter'],
};

const experience = [
  {
    role: 'Data Science Intern',
    org: 'ONGC',
    period: 'May 2024 – Jul 2024',
    tags: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV', 'CNN', 'RNN'],
    points: [
      'Built a real-time sign language detection system using deep learning.',
      'Leveraged OpenCV for video/image processing pipelines and MediaPipe for hand keypoint extraction.',
      'Applied CNN and RNN architectures for gesture sequence recognition.',
    ],
  },
  {
    role: 'Web Development Intern',
    org: 'Self-Sponsored Project',
    period: 'Jun 2023 – Jul 2023',
    tags: ['HTML', 'CSS', 'GitHub'],
    points: [
      'Developed a middleware platform connecting users with multiple organizations.',
      'Built a clean product-showcase UI highlighting services from various organizations.',
    ],
  },
];

const projects = [
  {
    title: 'Sign Language Detection',
    period: 'Jun 2024',
    tags: ['Python', 'MediaPipe', 'TensorFlow', 'scikit-learn', 'NumPy'],
    desc: 'A hand-gesture recognition system for human-computer interaction. Captures gesture image datasets, extracts keypoints via MediaPipe, and feeds temporal sequences into a trained classification model — demonstrating practical ML + computer vision utility.',
  },
  {
    title: 'News Classification (Fake vs Real)',
    period: 'Jan – Mar 2024',
    tags: ['Python', 'Pandas', 'scikit-learn', 'NLP', 'TF-IDF'],
    desc: 'Trained and optimized multiple ML models — LR, DT, Gradient Boosting, Random Forest — on news article datasets. Hyperparameter-tuned the GBC model to achieve 0.99 accuracy, significantly boosting predictive reliability.',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Section({ id, className, children }) {
  const [ref, visible] = useInView();
  return (
    <section id={id} className={`${className || ''} ${visible ? 'in-view' : ''}`} ref={ref}>
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveNav(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="portfolio">
      {/* ── Navbar ── */}
      <nav className={`navbar ${scrollY > 20 ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <span className="logo">YS<span className="logo-dot">.</span></span>
          <ul className="nav-links">
            {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map(id => (
              <li key={id}>
                <a href={`#${id}`} className={activeNav === id ? 'active' : ''}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="home" className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow" />
        <div className="hero-content" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Yogesh<br />Sharma</h1>
          <p className="hero-role">
            <span className="role-tag">CS Engineer</span>
            <span className="role-sep">·</span>
            <span className="role-tag">ML Enthusiast</span>
            <span className="role-sep">·</span>
            <span className="role-tag">Data Scientist</span>
          </p>
          <p className="hero-sub">B.Tech @ RTU Kota &nbsp;|&nbsp; GPA 9.12 / 10</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </div>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── About ── */}
      <Section id="about" className="about">
        <div className="container">
          <div className="section-label">01 / About</div>
          <h2 className="section-title">Who I Am</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a final-year Computer Science student at Rajasthan Technical University, Kota,
                graduating in 2025 with a 9.12 GPA. I love sitting at the intersection of
                <strong> machine learning</strong> and <strong>software engineering</strong> —
                turning raw data into systems that actually work in the real world.
              </p>
              <p>
                From optimizing gradient boosting classifiers to building sign-language detection
                systems at ONGC, I enjoy solving problems that have tangible impact. I'm always
                looking for the next challenge that pushes me to learn something new.
              </p>
            </div>
            <div className="about-card">
              <div className="card-row">
                <span className="card-label">Email</span>
                <a href="mailto:sharmayogesh6128@gmail.com" className="card-val link">
                  sharmayogesh6128@gmail.com
                </a>
              </div>
              <div className="card-row">
                <span className="card-label">Phone</span>
                <span className="card-val">+91 76653 07279</span>
              </div>
              <div className="card-row">
                <span className="card-label">GitHub</span>
                <a href="https://github.com/Yogesh1170" className="card-val link" target="_blank" rel="noreferrer">
                  Yogesh1170
                </a>
              </div>
              <div className="card-row">
                <span className="card-label">LinkedIn</span>
                <a href="https://linkedin.com/in/yogeshsharma" className="card-val link" target="_blank" rel="noreferrer">
                  yogeshsharma
                </a>
              </div>
              <div className="card-row">
                <span className="card-label">Location</span>
                <span className="card-val">Kota, Rajasthan, IN</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Experience ── */}
      <Section id="experience" className="experience">
        <div className="container">
          <div className="section-label">02 / Experience</div>
          <h2 className="section-title">Where I've Worked</h2>
          <div className="timeline">
            {experience.map((exp, i) => (
              <div className="timeline-item" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <div className="tc-header">
                    <div>
                      <h3 className="tc-role">{exp.role}</h3>
                      <span className="tc-org">{exp.org}</span>
                    </div>
                    <span className="tc-period">{exp.period}</span>
                  </div>
                  <ul className="tc-points">
                    {exp.points.map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                  <div className="tag-row">
                    {exp.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
            {/* Education entry */}
            <div className="timeline-item" style={{ animationDelay: '0.3s' }}>
              <div className="timeline-dot edu-dot" />
              <div className="timeline-card">
                <div className="tc-header">
                  <div>
                    <h3 className="tc-role">B.Tech — Computer Science</h3>
                    <span className="tc-org">Rajasthan Technical University, Kota</span>
                  </div>
                  <span className="tc-period">2021 – 2025</span>
                </div>
                <p className="tc-gpa">GPA: <strong>9.12 / 10</strong></p>
                <p className="tc-courses">
                  Relevant coursework: DBMS, Algorithms &amp; Data Structures, DA &amp; AI, OS, Compiler Design, COA
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Projects ── */}
      <Section id="projects" className="projects">
        <div className="container">
          <div className="section-label">03 / Projects</div>
          <h2 className="section-title">Things I've Built</h2>
          <div className="projects-grid">
            {projects.map((proj, i) => (
              <div className="proj-card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="proj-header">
                  <span className="proj-num">0{i + 1}</span>
                  <span className="proj-period">{proj.period}</span>
                </div>
                <h3 className="proj-title">{proj.title}</h3>
                <p className="proj-desc">{proj.desc}</p>
                <div className="tag-row">
                  {proj.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Skills ── */}
      <Section id="skills" className="skills">
        <div className="container">
          <div className="section-label">04 / Skills</div>
          <h2 className="section-title">What I Work With</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([cat, items]) => (
              <div className="skill-group" key={cat}>
                <h4 className="skill-cat">{cat}</h4>
                <div className="skill-pills">
                  {items.map(s => <span className="skill-pill" key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Contact ── */}
      <Section id="contact" className="contact">
        <div className="container">
          <div className="section-label">05 / Contact</div>
          <h2 className="section-title">Let's Talk</h2>
          <p className="contact-sub">
            Open to internships, full-time roles, research collaborations, or just a good
            conversation about ML. Drop me a line!
          </p>
          <div className="contact-links">
            <a href="mailto:sharmayogesh6128@gmail.com" className="clink">
              <span className="clink-icon">✉</span> Email
            </a>
            <a href="https://github.com/Yogesh1170" className="clink" target="_blank" rel="noreferrer">
              <span className="clink-icon">⌥</span> GitHub
            </a>
            <a href="https://linkedin.com/in/yogeshsharma" className="clink" target="_blank" rel="noreferrer">
              <span className="clink-icon">in</span> LinkedIn
            </a>
          </div>
        </div>
      </Section>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>© 2025 Yogesh Sharma — Built with React</p>
      </footer>
    </div>
  );
}