import { useEffect, useState, type ReactNode } from 'react';

type Project = {
  name: string;
  subtitle: string;
  description: string;
  tags: string[];
  url: string;
  demo?: string;
};

type IconProps = { name: string; size?: number };
type SocialLinkProps = { href: string; label: string; icon: string };
type ExperienceCardProps = { initials: string; title: string; role: string; period: string; detail: string; logo?: string };
type ProjectCardProps = { project: Project; variant?: 'featured' | 'project' };
type BottomNavigationProps = { active: string };

const projects = [
  { name: 'Philomathic', subtitle: 'Autonomous Multi-Agent Research Engine', description: 'Gathers context, analyzes information, and produces structured insights through coordinated AI agents.', tags: ['Python', 'LangChain', 'Multi-agent'], url: 'https://github.com/PradeepSomannavar/Philomathic-An-Autonomous-Multi-Agent-Research-Engine', demo: 'https://philomathic.streamlit.app/' },
  { name: 'NetFilterX-DPI', subtitle: 'Deep Packet Inspection & Security Dashboard', description: 'A multi-threaded packet inspection project with traffic classification, TLS SNI analysis, and a React security dashboard.', tags: ['Networking', 'Security', 'React'], url: 'https://github.com/PradeepSomannavar/NetFilterX-DPI' },
  { name: 'CARSCANAI', subtitle: 'AI-assisted vehicle inspection', description: 'An AI-powered car scanning application exploring damage analysis and computer-vision inspection workflows.', tags: ['Python', 'Computer vision', 'AI/ML'], url: 'https://github.com/PradeepSomannavar/CARSCANAI_APP' },
  { name: 'MedInfer', subtitle: 'Healthcare inference project', description: 'AI-assisted health analysis built around clinical prediction and structured decision-support workflows.', tags: ['Python', 'Healthcare AI', 'Machine learning'], url: 'https://github.com/PradeepSomannavar/MedInfer' },
  { name: 'Property Document Verifier', subtitle: 'AI-powered property document checks', description: 'Extracts key information from records and supports property-document verification workflows.', tags: ['Document AI', 'OCR', 'Verification'], url: 'https://github.com/PradeepSomannavar/ai-powered-property-document-verifier' },
  { name: 'CI/CD for Machine Learning', subtitle: 'Automated model delivery workflow', description: 'A GitHub Actions pipeline to train, validate, package, and deploy a drug-classification model.', tags: ['MLOps', 'GitHub Actions', 'Hugging Face'], url: 'https://github.com/PradeepSomannavar/CICD-for-MachineLearning' },
  { name: 'NetSentryML', subtitle: 'Machine learning for network security', description: 'Explores traffic analysis, anomaly detection, and intelligent monitoring for network security.', tags: ['Python', 'Cybersecurity', 'Anomaly detection'], url: 'https://github.com/PradeepSomannavar/NetSentryML' },
  { name: 'Netflix Recommendation', subtitle: 'Data analysis & recommendations', description: 'An EDA and NLP recommendation workflow using content metadata and similarity.', tags: ['Python', 'NLP', 'Data analysis'], url: 'https://github.com/PradeepSomannavar/Netflix-Data-Analysis-and-Recommendation-System' },
  { name: 'DeepLearning', subtitle: 'Neural network experiments', description: 'Learning implementations and model-training experiments for deep-learning concepts.', tags: ['Python', 'Deep learning', 'Neural networks'], url: 'https://github.com/PradeepSomannavar/DeepLearning' },
  { name: 'NLP End-to-End Learning', subtitle: 'A practical NLP learning repository', description: 'Text preprocessing, feature extraction, modelling, and evaluation workflows.', tags: ['Python', 'NLP', 'Machine learning'], url: 'https://github.com/PradeepSomannavar/nlp-end-to-end-learning' },
  { name: 'QuickBlog', subtitle: 'AI-assisted blogging platform', description: 'A full-stack blogging platform foundation with AI integration and publishing workflows.', tags: ['MERN', 'AI integration', 'Full stack'], url: 'https://github.com/PradeepSomannavar/QuickBlog' },
  { name: 'Car Damage Detection', subtitle: 'Computer vision for vehicle assessment', description: 'A vision project to detect and classify damaged vehicle regions for inspection.', tags: ['Python', 'Computer vision', 'Deep learning'], url: 'https://github.com/PradeepSomannavar/CarDamageDetection' },
  { name: 'KakeWalk', subtitle: 'Bakery and food storefront', description: 'A customer-facing web experience focused on product discovery and responsive browsing.', tags: ['Web app', 'UI design', 'Responsive'], url: 'https://github.com/PradeepSomannavar/KakeWalk' },
  { name: 'Clinic AI Landing Page', subtitle: 'Healthcare product presentation', description: 'A responsive landing-page concept for an AI-powered clinic platform.', tags: ['React', 'Healthcare', 'Frontend'], url: 'https://github.com/PradeepSomannavar/clinic-ai-landing-page' },
  { name: 'Suraksha AI', subtitle: 'Flood and landslide risk prediction', description: 'An interactive risk-assessment project based on environmental signals.', tags: ['Python', 'Streamlit', 'Predictive analytics'], url: 'https://github.com/PradeepSomannavar/Suraksha-ai' },
];

const skillGroups = [
  { name: 'AI/ML/LLM', skills: ['LangChain', 'LangGraph', 'PyTorch', 'Scikit-learn', 'FAISS', 'RAG', 'QLoRA', 'Word2Vec'] },
  { name: 'Languages', skills: ['Python', 'SQL', 'Java', 'JavaScript'] },
  { name: 'Backend & Apps', skills: ['FastAPI', 'Flask', 'Streamlit', 'REST APIs', 'React', 'Node.js'] },
  { name: 'Cloud & Tools', skills: ['AWS EC2', 'S3', 'CloudFront', 'GitHub Actions', 'Git', 'Postman'] },
];

function skillIcon(skill: string): string {
  const value = skill.toLowerCase();
  if (value.includes('python')) return 'terminal';
  if (value.includes('react') || value.includes('javascript') || value.includes('java')) return 'code';
  if (value.includes('node') || value.includes('api') || value.includes('flask')) return 'server';
  if (value.includes('aws') || value.includes('cloud')) return 'cloud';
  if (value.includes('sql') || value.includes('faiss')) return 'database';
  if (value.includes('ai') || value.includes('ml') || value.includes('torch') || value.includes('rag')) return 'brain';
  return 'package';
}

const sections = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'file' },
  { id: 'work', label: 'Work', icon: 'work' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
  { id: 'projects', label: 'Projects', icon: 'code' },
  { id: 'education', label: 'Education', icon: 'education' },
];

function Icon({ name, size = 18 }: IconProps) {
  if (name === 'github') {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>;
  }
  if (name === 'linkedin') {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
  }
  const drawings: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
    work: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></>,
    book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 4.5v15A2.5 2.5 0 0 1 6.5 17H20"/></>,
    code: <><path d="m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16"/></>,
    education: <><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    command: <><path d="M9 7V5a3 3 0 1 0-3 3h2M15 7V5a3 3 0 1 1 3 3h-2M9 17v2a3 3 0 1 1-3-3h2M15 17v2a3 3 0 1 0 3-3h-2M8 8h8v8H8z"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    cv: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></>,
    bookmark: <path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4z"/>,
    terminal: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></>,
    server: <><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/></>,
    cloud: <path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.3A7 7 0 1 0 4 16.3"/>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
    brain: <><path d="M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 4 11a4 4 0 0 0 1 7.7A3 3 0 0 0 12 18Z"/><path d="M12 18V5a3 3 0 0 1 5.8-1A4 4 0 0 1 20 11a4 4 0 0 1-1 7.7A3 3 0 0 1 12 18Z"/></>,
    package: <><path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9"/></>,
    aperture: <><circle cx="12" cy="12" r="9"/><path d="m14 10 5-5M10 10 6 4M8 14l-5 1M14 14l3 6M10 14l-1 7"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{drawings[name]}</svg>;
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return <a className="social-button" href={href} aria-label={label} title={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}><Icon name={icon} size={17}/></a>;
}

function ExperienceCard({ initials, title, role, period, detail, logo }: ExperienceCardProps) {
  return <div className="experience-item"><div className="company-mark" aria-hidden="true">{logo ? <img src={logo} alt=""/> : initials}</div><article className="experience-card"><div className="experience-head"><div className="company-title"><h3>{title}</h3>{title === 'VRIF' && <span className="experience-badge">AI / ML</span>}</div><div className="experience-meta"><time>{period}</time></div></div><p className="mono-role">{role}</p><p className="experience-detail">{detail}</p></article></div>;
}

function ProjectCard({ project, variant = 'project' }: ProjectCardProps) {
  return <article className={`project-card ${variant === 'featured' ? 'featured-project-card' : ''}`}><div className="project-card-head"><a href={project.url} target="_blank" rel="noreferrer" className="project-title"><span>{project.name}</span>{variant === 'featured' ? <span className="featured-external" aria-hidden="true">↗</span> : <span className="project-link-indicator" aria-label="External project link"/>}</a></div><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>;
}

function BottomNavigation({ active }: BottomNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const menuItems = [
    ...sections.map(({ id, label }) => ({ label, href: `#${id}` })),
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
    { label: 'Email Pradeep', href: 'mailto:pradeep.s0636@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/PradeepSomannavar' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pradeep-somannavar' },
  ].filter(item => item.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'j') {
        event.preventDefault();
        setMenuOpen(!menuOpen);
        setQuery('');
      }
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  return <>
    <nav className="bottom-nav" aria-label="Page sections">
      {sections.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'nav-item active' : 'nav-item'}><Icon name={item.icon} size={18}/><span>{item.label}</span></a>)}
    </nav>
    {menuOpen && <div className="command-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setMenuOpen(false); }}>
      <section className="command-dialog" role="dialog" aria-modal="true" aria-label="Command menu">
        <input autoFocus type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Type a command or search..." aria-label="Search commands" />
        <div className="command-heading">Navigation &amp; links</div>
        <div className="command-results">{menuItems.length ? menuItems.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<span>↗</span></a>) : <p>No results found.</p>}</div>
        <button className="print-action" type="button" onClick={() => { setMenuOpen(false); window.print(); }}>Print this page</button>
        <p className="command-hint">Press <kbd>⌘</kbd>J or <kbd>Ctrl</kbd>J to toggle</p>
      </section>
    </div>}
  </>;
}

export default function App() {
  const [active, setActive] = useState('top');
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const visibleProjects = showAll ? projects.slice(2) : projects.slice(2, 6);
  const allSkills = skillGroups.flatMap(group => group.skills);
  const visibleSkills = selectedSkillGroup
    ? skillGroups.find(group => group.name === selectedSkillGroup)?.skills ?? []
    : allSkills;

  useEffect(() => {
    const nodes = sections
      .map(item => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(entries => {
      if (window.scrollY < 120) {
        setActive('top');
        return;
      }
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .15, .4] });
    nodes.forEach(node => observer.observe(node));
    const handleScroll = () => { if (window.scrollY < 120) setActive('top'); };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', handleScroll); };
  }, []);

  const card = (project: Project, variant: 'featured' | 'project' = 'project') => <ProjectCard key={project.name} project={project} variant={variant} />;

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <main className="page" id="main">
      <section className="intro" id="top" aria-labelledby="name-heading">
        <div className="intro-copy"><h1 id="name-heading">Pradeep Somannavar</h1><p className="tagline">Software Developer, AI/ML Engineer</p><div className="social-row"><SocialLink href="mailto:pradeep.s0636@gmail.com" label="Email" icon="mail"/><SocialLink href="https://github.com/PradeepSomannavar" label="GitHub" icon="github"/><SocialLink href="https://www.linkedin.com/in/pradeep-somannavar" label="LinkedIn" icon="linkedin"/><a className="resume-link" href="/assets/Pradeep_Somannavar_Resume.pdf" download><Icon name="cv" size={15}/> CV</a></div></div>
        <img className="profile-photo" src="/assets/about.jpeg" alt="Pradeep Somannavar"/>
      </section>

      <section className="content-section about-section" id="about"><h2>About</h2><p className="about-text">I am a B.E. Computer Science graduate from SG Balekundri Institute of Technology, Belagavi, currently working as a Software Developer and AI/ML Engineer. I build practical AI systems across LLM applications, RAG, multi-agent workflows, computer vision, MLOps, APIs, and full-stack AI tools. My approach: useful AI starts with clear problems, clean systems, and consistent execution.</p><button className="more-about" type="button" aria-expanded={aboutExpanded} onClick={() => setAboutExpanded(!aboutExpanded)}><Icon name="cv" size={15}/>{aboutExpanded ? 'Show Less' : 'More About Me'}</button>{aboutExpanded && <div className="about-more-content"><h3>What I work on</h3><p>My work spans applied machine learning, LLM-powered applications, backend APIs, and full-stack product development. I focus on turning technical ideas into practical, usable systems.</p><p>Currently based in Belagavi, Karnataka. I completed a B.E. in Computer Science &amp; Engineering at SG Balekundri Institute of Technology (VTU).</p></div>}</section>

      <section className="content-section work-section" id="work"><h2>Work Experience</h2><div className="experience-list"><ExperienceCard initials="PS" logo="/assets/mymane.jpg" title="Software Developer" role="AI/ML Engineer" period="Current" detail="Building software and applied AI/ML systems across backend APIs, model workflows, and full-stack delivery."/><ExperienceCard initials="V" logo="/assets/vrif.jpg" title="VRIF" role="AI/ML Intern" period="Aug 2025 – May 2026" detail="Worked on LLM applications, machine-learning pipelines, computer vision, and full-stack AI systems."/></div></section>

      <section className="content-section featured-section"><div className="section-heading-row"><h2>Featured Open Source Work</h2></div><div className="project-grid featured-grid">{projects.slice(0, 2).map(project => card(project, 'featured'))}</div></section>

      <section className="content-section skills-section" id="skills"><h2>Skills</h2><div className="skill-category-list"><button type="button" className={selectedSkillGroup === null ? 'skill-category selected' : 'skill-category'} aria-pressed={selectedSkillGroup === null} onClick={() => { setSelectedSkillGroup(null); setSelectedSkill(null); }}><Icon name="aperture" size={15}/> All Skills <b>{allSkills.length}</b></button>{skillGroups.map(group => <button key={group.name} type="button" className={selectedSkillGroup === group.name ? 'skill-category selected' : 'skill-category'} aria-pressed={selectedSkillGroup === group.name} onClick={() => { setSelectedSkillGroup(selectedSkillGroup === group.name ? null : group.name); setSelectedSkill(null); }}><Icon name={group.name === 'AI/ML/LLM' ? 'brain' : group.name === 'Languages' ? 'code' : group.name === 'Cloud & Tools' ? 'cloud' : 'server'} size={15}/> {group.name} <b>{group.skills.length}</b></button>)}</div><div className="skill-cloud">{visibleSkills.map((skill, index) => <button key={`${skill}-${index}`} type="button" className={selectedSkill === skill ? 'skill-chip selected' : 'skill-chip'} onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)} aria-pressed={selectedSkill === skill}><Icon name={skillIcon(skill)} size={14}/>{skill}</button>)}</div><p className="skill-count">Showing {visibleSkills.length} {selectedSkillGroup ? `skills in ${selectedSkillGroup}` : 'total skills'}</p><div className="certifications"><h3>Certifications</h3><p>Oracle Certified AI Foundations Associate · AI and Machine Learning · Python Programming · Deep Learning</p></div></section>

      <section className="content-section projects-section" id="projects"><div className="section-heading-row"><h2>Projects</h2><span className="muted-caption">Showing {visibleProjects.length} of {projects.length - 2}</span></div><div className="project-grid project-list">{visibleProjects.map(project => card(project))}</div>{!showAll && <button className="show-more" type="button" onClick={() => setShowAll(true)}>Show more projects <span>⌄</span></button>}</section>

      <section className="content-section education-section" id="education"><h2>Education</h2><article className="education-card"><img className="education-logo" src="/assets/SGBIT.png" alt="S.G. Balekundri Institute of Technology logo"/><div className="education-copy"><h3>B.E. in Computer Science &amp; Engineering</h3><p>SG Balekundri Institute of Technology, Belagavi (VTU)</p></div><div className="education-meta"><span>2022 – 2026</span><strong>CGPA: 8.8</strong></div></article></section>

      <section className="content-section contact-section" id="contact"><h2>Contact</h2><p>Open to software development, AI/ML, full-stack AI, and applied machine-learning opportunities.</p><div className="contact-row"><a href="mailto:pradeep.s0636@gmail.com"><Icon name="mail" size={17}/> pradeep.s0636@gmail.com</a><span>Belagavi, Karnataka, India</span><a href="tel:+916364739856">+91 6364739856</a></div></section>
      <footer className="footer"><span>Pradeep Somannavar · {new Date().getFullYear()}</span><a href="#top">Back to top ↑</a></footer>
    </main>
    <BottomNavigation active={active}/>
  </>;
}
