import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import './style.css';
import agenticImg from './assets/agentic-ecommerce.jpg';
import alzheimersImg from './assets/alzheimers-detection.jpg';
import stockflowImg from './assets/stockflow-inventory.jpg';
import videosnapImg from './assets/videosnap.jpg';

// Replace with your LinkedIn profile URL when ready.
const LINKEDIN_URL = '';

const projects = [

  {
    num: '01',
    category: 'AI / GENERATIVE AI',
    title: 'Agentic AI E-Commerce',
    description:
      'An AI shopping assistant designed to search products, answer questions using retrieval-augmented generation, check inventory and help customers with support workflows.',
    stack: ['Python', 'FastAPI', 'RAG', 'PostgreSQL'],
    link: 'https://github.com/phanisurya-7',
    accent: 'mint',
    image: agenticImg,
    imageAlt:
      'Abstract 3D illustration of a neural core connected to parcel cubes and search rings',
    Icon: BrainCircuit,
  },
  {
    num: '02',
    category: 'FULL STACK',
    title: 'StockFlow Inventory',
    description:
      'An inventory management application with organization-based products, authentication, stock tracking and a responsive React interface.',
    stack: ['Django REST', 'React', 'MySQL'],
    link: 'https://stockflow-inventory-management-gamma.vercel.app/',
    accent: 'lavender',
    image: stockflowImg,
    imageAlt:
      'Isometric 3D illustration of modular shelves, storage blocks, and connector rails',
    Icon: Database,
  },
  {
    num: '03',
    category: 'DEEP LEARNING',
    title: 'Alzheimer’s Detection',
    description:
      'A deep-learning project exploring MRI image classification for Alzheimer’s disease stages using transfer-learning architectures.',
    stack: ['Python', 'TensorFlow', 'CNN', 'DenseNet'],
    link: 'https://github.com/phanisurya-7',
    accent: 'peach',
    image: alzheimersImg,
    imageAlt:
      'Minimalist 3D illustration of translucent brain contours and layered neural waves',
    Icon: Code2,
  },
  {
    num: '04',
    category: 'WEB DEVELOPMENT',
    title: 'VideoSnap',
    description:
      'A Django web application project with user accounts and content-focused features, built as a practical full-stack learning project.',
    stack: ['Python', 'Django', 'HTML', 'CSS'],
    link: 'https://phanisurya-7.github.io/videosnap/',
    accent: 'blue',
    image: videosnapImg,
    imageAlt:
      'Minimalist 3D illustration of a frosted glass camera lens, film frames, and play prism',
    Icon: Globe,
  }, {
    num: '01',
    category: 'GENERATIVE AI',
    title: 'AI Resume Analyzer',
    description:
      'An AI-powered resume analysis platform that evaluates resumes against job descriptions, identifies skill gaps, provides actionable feedback, and helps candidates tailor their resumes for better job alignment.',
    stack: ['Python', 'Generative AI', 'React', 'AI'],
    link: 'https://ai-resume-analyzer-embo8qfcq-phanisurya-7.vercel.app/',
    accent: 'mint',
    image: agenticImg,
    imageAlt: 'AI-powered resume analysis application',
    Icon: BrainCircuit,
  },
];

const skillGroups = [
  { label: 'LANGUAGES', items: 'Python · Java · SQL · JavaScript' },
  { label: 'BACKEND', items: 'Django · FastAPI · REST APIs' },
  { label: 'FRONTEND', items: 'React · HTML · CSS · Vite' },
  { label: 'DATA & AI', items: 'Machine Learning · Deep Learning · RAG · NLP' },
  { label: 'DATABASES', items: 'MySQL · PostgreSQL' },
  { label: 'TOOLS', items: 'Git · GitHub · VS Code' },
];

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function LinkedInLink({ iconSize }) {
  if (LINKEDIN_URL) {
    return (
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
      >
        <Linkedin size={iconSize} aria-hidden="true" /> LinkedIn
      </a>
    );
  }

  return (
    <span
      className="social-placeholder"
      aria-disabled="true"
      title="Set LINKEDIN_URL in src/main.jsx to enable"
    >
      <Linkedin size={iconSize} aria-hidden="true" /> LinkedIn
    </span>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#home">
          PHANI SURYA RAJ<span>.</span>
        </a>

        <nav id="primary-nav" className={menuOpen ? 'open' : ''}>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-cta" href="#contact">
            Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="dot" aria-hidden="true" /> AVAILABLE FOR OPPORTUNITIES
            </div>
            <h1>
              Building software.
              <br />
              <em>Exploring AI.</em>
            </h1>
            <p className="intro">
              Hi, I’m <strong>Phani Surya Raj Maddala</strong> — a developer
              interested in building useful software, intelligent applications,
              and thoughtful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                Explore my work <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="button secondary" href="#contact">
                Get in touch <Mail size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="socials">
              <a
                href="https://github.com/phanisurya-7"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} aria-hidden="true" /> GitHub
              </a>
              <LinkedInLink iconSize={17} />
            </div>
          </div>

          <div className="hero-aside">
            <div className="profile-card">
              <div className="card-top">
                <span>PROFILE / 2026</span>
                <span aria-hidden="true">↗</span>
              </div>
              <div className="monogram" aria-hidden="true">
                P<span>.</span>
              </div>
              <h3>Developer &amp; AI Enthusiast</h3>
              <p>
                Turning ideas into applications with Python, modern web
                technologies and AI.
              </p>
              <div className="profile-tags">
                <span>Python</span>
                <span>AI / ML</span>
                <span>Full Stack</span>
              </div>
            </div>
            <div className="note">
              <span className="note-mark" aria-hidden="true">
                ✳
              </span>
              <span>
                Curious by nature.
                <br />
                Building by practice.
              </span>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 — ABOUT</div>
          <div className="about-content">
            <h2>
              Developer with a curiosity for <span>how things work.</span>
            </h2>
            <p>
              I’m an Electronics and Communication Engineering graduate who enjoys
              solving problems through code. My interests span backend
              development, AI/ML and full-stack applications. I’m continuously
              learning, experimenting, and turning concepts into practical
              projects.
            </p>
            <a className="text-link" href="#contact">
              More about me <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <div>
              <div className="section-label">02 — SELECTED WORK</div>
              <h2>
                Things I’ve built<span>.</span>
              </h2>
            </div>
            <p>
              A selection of projects where I’ve explored software engineering,
              AI and practical problem-solving.
            </p>
          </div>
          <div className="projects">
            {projects.map(
              ({
                num,
                category,
                title,
                description,
                stack,
                link,
                accent,
                image,
                imageAlt,
                Icon,
              }) => (
                <article className={`project ${accent}`} key={num}>
                  <div className="project-meta">
                    <span>
                      {num} / {category}
                    </span>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${title}`}
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <a
                    className="project-visual"
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title}`}
                  >
                    <img
                      className="visual-art"
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                    />
                    <div className="visual-icon" aria-hidden="true">
                      <Icon size={17} />
                    </div>
                    <span className="visual-number" aria-hidden="true">
                      {num}
                    </span>
                  </a>
                  <h3>{title}</h3>
                  <p className="project-desc">{description}</p>
                  <div className="stack">
                    {stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-label">03 — TOOLKIT</div>
          <div className="skills-content">
            <h2>
              Tools I work
              <br />
              <span>with.</span>
            </h2>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <small>{group.label}</small>
                  <p>{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">04 — CONTACT</div>
          <div className="contact-main">
            <h2>
              Have an opportunity
              <br />
              or an idea? <em>Let’s talk.</em>
            </h2>
            <a className="button primary" href="mailto:phanisuryaraj7@gmail.com">
              Send me an email <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-links">
              <a href="mailto:phanisuryaraj7@gmail.com">
                <Mail size={16} aria-hidden="true" /> Email
              </a>
              <a
                href="https://github.com/phanisurya-7"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
              <LinkedInLink iconSize={16} />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Phani Surya Raj Maddala</span>
        <span>Designed with intention. Built with code.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
