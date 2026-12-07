'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Database, Download, Github, Linkedin, Mail, MapPin, Menu, MessageCircle, MonitorSmartphone, Phone, Send, Sparkles, Terminal, X, Zap } from 'lucide-react';

const skills = [
  { title: 'Frontend', icon: MonitorSmartphone, items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5 & CSS3', 'Tailwind CSS', 'Ant Design'] },
  { title: 'Backend', icon: Terminal, items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'RESTful APIs', 'Socket.IO'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { title: 'Tools & workflow', icon: Code2, items: ['Git & GitHub', 'Postman', 'RTK Query', 'API Testing', 'Functional Testing', 'React-PDF'] },
];
const experiences = [
  { role: 'Full Stack Developer', company: 'Airwix Technologies', place: 'Nikol, Ahmedabad', date: 'Nov 2025 — Dec 2026', type: 'Full-time', points: ['Developed and maintained ERP and HRMS modules supporting business operations.', 'Built RESTful APIs and connected frontend and backend workflows using React.js, Node.js and TypeScript.', 'Integrated APIs and application state with RTK Query; created reusable forms, tables, filters and common components.', 'Implemented dynamic forms, validations, permissions and business workflows.', 'Created static and dynamic PDF templates and document-generation features using React-PDF Renderer.', 'Performed software and API testing, debugging and troubleshooting across frontend, backend and functional modules.', 'Used ChatGPT, Gemini and Claude for code understanding, analysis and development support.'], stack: ['React.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'RTK Query', 'PNPM'] },
  { role: 'Laravel Developer Intern', company: 'Elightwalk Technologies Pvt. Ltd.', place: 'Old Vadaj, Ahmedabad', date: 'Jul 2025 — Sep 2025', type: 'Internship', points: ['Developed web application features using Laravel, PHP, MySQL, HTML, CSS and JavaScript.', 'Implemented CRUD operations and database-driven functionality.', 'Built authentication, middleware, pagination, email functionality and shopping-cart features.', 'Worked with Laravel routing, controllers, models, validation and database operations.', 'Debugged and tested application features against project requirements.'], stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'] }
];
const projects = [
  { number: '01', title: 'Eyewear Management', category: 'Business Management Application', description: 'An optical business management application focused on organizing products and day-to-day store workflows.', features: ['Inventory, product and category management', 'Cart and order placement functionality', 'Authentication and CRUD workflows', 'Email notifications'], stack: ['Laravel', 'MySQL', 'Bootstrap', 'HTML', 'CSS'], accent: 'blue', liveUrl: '' },
  { number: '02', title: 'Real-Time Chat System', category: 'Real-time Web Application', description: 'A multi-user chat application enabling people to communicate instantly through live, bidirectional messaging.', features: ['Real-time messaging with Socket.IO', 'User join and leave notifications', 'Sound alerts for new messages and user activity', 'Responsive layouts for mobile and desktop'], stack: ['Node.js', 'Socket.IO', 'JavaScript', 'HTML', 'CSS'], accent: 'violet', liveUrl: 'https://chat-app-2-6dj0.onrender.com/' }
];
const learning = [
  { name: 'Generative AI Fundamentals', note: 'Understanding the foundations and practical possibilities of GenAI' },
  { name: 'LLM Fundamentals', note: 'Learning how Large Language Models work and where they fit in applications' },
  { name: 'RAG Concepts', note: 'Exploring Retrieval-Augmented Generation and knowledge-grounded responses' },
  { name: 'Prompt Engineering', note: 'Learning to structure prompts for clearer, more useful model outputs' },
  { name: 'AI-assisted Development', note: 'Using ChatGPT, Claude and Gemini for coding, debugging and problem-solving' },
];
const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Learning', '#learning'], ['Contact', '#contact']];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main>
    <header className="site-header"><a className="brand" href="#home"><span className="brand-mark">K.</span><span>KRISHNA SUTHAR</span></a>
      <nav className="desktop-nav">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
      <a className="header-cta" href="mailto:sutharkrishna011@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    {menuOpen && <nav className="mobile-nav">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="availability"><span className="pulse-dot" /> OPEN TO THE RIGHT OPPORTUNITY</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08 }}>Building digital<br /><span>experiences</span> that<br />work beautifully.</motion.h1>
        <motion.p className="hero-intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .16 }}>I&apos;m <strong>Krishna Suthar</strong>, a Full Stack Developer working with React.js, Node.js and Laravel. I build practical web applications and am exploring how AI can make them smarter.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}><a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a><a className="button button-ghost" href="/Krishna-Suthar-Resume.pdf" download>Download CV <Download size={16} /></a></motion.div>
        <div className="hero-meta"><span><MapPin size={15} /> Ahmedabad, India</span><span><BriefcaseBusiness size={15} /> 1.5 years experience</span></div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .2 }}>
        <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-core"><span className="core-symbol">&lt;/&gt;</span><span className="core-name">KRISHNA</span><span className="core-role">FULL STACK DEVELOPER</span></div>
        <div className="float-card card-react"><span className="float-icon">⚛</span><span>React.js</span></div><div className="float-card card-node"><span className="float-icon">◈</span><span>Node.js</span></div><div className="float-card card-ai"><Sparkles size={15} /><span>Exploring AI</span></div>
        <div className="visual-caption">CURIOUS BY NATURE. BUILT TO CREATE.</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>

    <section className="intro-strip"><div className="section-wrap strip-inner"><span>WHAT I BRING</span><p>Thoughtful interfaces <i>✳</i> Reliable backend logic <i>✳</i> Business-focused solutions <i>✳</i> Continuous learning</p></div></section>

    <section className="content-section section-wrap" id="about"><SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title="Developer mindset.\nProblem-solving approach." text="I enjoy turning requirements into useful, maintainable software." />
      <div className="about-grid"><div className="about-main"><p className="about-lead">I&apos;m a BCA graduate with around <em>1.5 years of software development experience</em> across full-stack web development and Laravel.</p><p>My experience includes building ERP and HRMS modules, developing REST APIs, connecting frontend and backend workflows, creating reusable UI components, and troubleshooting application issues. I value clean code, practical solutions and a smooth user experience.</p><p>I&apos;m currently expanding my skills in Generative AI concepts and exploring how LLMs, RAG and AI chatbots can be integrated into everyday applications. My goal is to grow as a full-stack developer who can build useful software with emerging technologies.</p><a className="text-link" href="mailto:sutharkrishna011@gmail.com">Let&apos;s connect <ArrowUpRight size={16} /></a></div>
        <div className="about-facts"><div className="fact-card"><span className="fact-number">1.5<span>+</span></span><span>Years of development experience</span></div><div className="fact-card"><span className="fact-number">3</span><span>Core technologies: React, Node & Laravel</span></div><div className="fact-card"><span className="fact-number">2</span><span>Featured projects in this portfolio</span></div><div className="fact-card fact-highlight"><Sparkles size={20} /><strong>Always learning</strong><span>Full Stack + AI integration direction</span></div></div></div>
    </section>

    <section className="content-section skills-section" id="skills"><div className="section-wrap"><SectionHeading eyebrow="02 / MY TOOLKIT" title="Technologies I work with." text="A practical toolkit for building, connecting and maintaining web applications." /><div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="skill-card-head"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{i + 1}</span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></motion.div> })}</div></div></section>

    <section className="content-section section-wrap" id="experience"><SectionHeading eyebrow="03 / WHERE I'VE WORKED" title="Experience that shaped me." text="Learning by building, improving and solving real application problems." /><div className="timeline">{experiences.map((job, i) => <motion.article className="experience-card" key={job.company} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className="timeline-marker" /><div className="experience-top"><div><span className="job-type">{job.type}</span><h3>{job.role}</h3><h4>{job.company}</h4><span className="job-place"><MapPin size={14} />{job.place}</span></div><span className="job-date">{job.date}</span></div><ul className="achievement-list">{job.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tag-list">{job.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div></motion.article>)}</div></section>

    <section className="content-section projects-section" id="projects"><div className="section-wrap"><SectionHeading eyebrow="04 / SELECTED WORK" title="Projects I've built." text="A couple of projects that reflect my hands-on development experience." /><div className="projects-grid">{projects.map((project, i) => <motion.article className={`project-card ${project.accent}`} key={project.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><div className="project-topline"><span>PROJECT {project.number}</span><span className="project-symbol">{i === 0 ? <Database size={22} /> : <MessageCircle size={22} />}</span></div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-features">{project.features.map(feature => <div key={feature}><span className="feature-check">↗</span>{feature}</div>)}</div><div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div><div className="project-foot">
      <span>PERSONAL / DEVELOPMENT PROJECT</span><span className="project-links">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-live-link"
          >
            Live Demo <ArrowUpRight size={16} />
          </a>
        )}</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div></motion.article>)}</div><p className="project-note">More project details, source-code links and live demos can be added when they are available.</p></div></section>

    <section className="content-section section-wrap" id="learning"><div className="learning-panel"><div className="learning-copy"><SectionHeading eyebrow="05 / WHAT I'M EXPLORING" title="Learning what's next." text="Building on my full-stack foundation and developing an understanding of AI-powered applications." /><div className="learning-callout"><Zap size={18} /><span>My direction: Full Stack Development + AI Integration</span></div><p className="learning-disclaimer">These are current learning areas and conceptual knowledge — not claimed as professional project experience.</p></div><div className="learning-list">{learning.map((item, i) => <div className="learning-item" key={item.name}><span className="learning-number">0{i + 1}</span><div><h3>{item.name}</h3><p>{item.note}</p></div><span className="learning-status">LEARNING</span></div>)}</div></div></section>

    <section className="content-section education-section"><div className="section-wrap"><SectionHeading eyebrow="06 / EDUCATION" title="The foundation." /><div className="education-grid"><article className="education-card education-primary"><span className="education-year">2023 — 2025</span><span className="education-degree">BACHELOR'S DEGREE</span><h3>Bachelor of Computer Applications</h3><p>P. D. Pandya Institute of Computer Application · Gujarat University</p><div className="education-score"><strong>7.67 CGPA</strong><span>First Class · 72.56%</span></div></article><article className="education-card"><span className="education-year">2021 — 2022</span><span className="education-degree">HIGHER SECONDARY</span><h3>HSC — Commerce</h3><p>Gujarat Secondary and Higher Secondary Education Board</p><div className="education-score"><strong>72.9%</strong></div></article><article className="education-card"><span className="education-year">2019 — 2020</span><span className="education-degree">SECONDARY</span><h3>SSC — Commerce</h3><p>Gujarat Secondary and Higher Secondary Education Board</p><div className="education-score"><strong>68.6%</strong></div></article></div></div></section>

    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner"><div>
        <span className="eyebrow">07 / HAVE A PROJECT OR OPPORTUNITY?</span>
        <h2>Let's build something<br /><span>meaningful.</span></h2>
        <p>I'm interested in Full Stack Developer, React Developer and Node.js Developer opportunities — especially roles where I can keep growing with AI integration.</p>
        <a className="button button-primary" href="mailto:sutharkrishna011@gmail.com?subject=Let's%20connect">Get in touch <Send size={16} /></a>
      </div>
        <div className="contact-details">
          <a href="mailto:sutharkrishna011@gmail.com">
            <span className="contact-icon"><Mail size={18} /></span>
            <span><small>EMAIL</small>sutharkrishna011@gmail.com</span>
            <ArrowUpRight size={17} />
          </a>
          <a href="tel:+918866261577"><span className="contact-icon"><Phone size={18} /></span>
            <span><small>PHONE</small>+91 88662 61577</span>
            <ArrowUpRight size={17} />
          </a>
          <a href="https://github.com/Krishnasuthar2401" target="_blank" rel="noopener noreferrer">
            <span className="contact-icon"><Github size={18} /></span>
            <span><small>GITHUB</small>Krishnasuthar2401</span>
            <ArrowUpRight size={17} />
          </a>
          <a href="https://github.com/Krishnasuthar9979" target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Github size={18} /></span>
            <span><small>GITHUB</small>Krishnasuthar9979</span>
            <ArrowUpRight size={17} />
          </a>
          <a href="https://www.linkedin.com/in/krishna-suthar-073a50319" target="_blank" rel="noopener noreferrer">
            <span className="contact-icon"><Linkedin size={18} /></span>
            <span><small>LINKEDIN</small>Krishna Suthar</span>
            <ArrowUpRight size={17} />
          </a>
          <div className="contact-location">
            <span className="contact-icon"><MapPin size={18} /></span>
            <span><small>LOCATION</small>Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </div>
    </section>
    <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">K.</span><span>KRISHNA SUTHAR</span></a><span>Designed & built with curiosity. © {new Date().getFullYear()} Krishna Suthar.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </main>;
}
