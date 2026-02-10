import {
  BadgeCheck,
  BookOpenText,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  Github,
  GraduationCap,
  Hexagon,
  Linkedin,
  Mail,
  MapPin,
  MonitorSmartphone,
  Phone,
  Rocket,
  School,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TerminalSquare,
  UserRound,
  Wrench,
} from 'lucide-react';

const profile = {
  name: 'Mandepudi Tirumala Surya Devi Prasanna Kumar',
  role: 'Python Full Stack Developer',
  location: 'Hyderabad, India',
  phone: '8688919404',
  email: 'tirumala.m01@gmail.com',
  github: 'https://github.com/TirumalaMandepudi',
  linkedin: 'https://linkedin.com/in/tirumalamandepudi07',
  summary:
    'Python Full Stack Developer with hands-on experience in Django, REST APIs, and relational databases. Built scalable web applications with authentication and CRUD functionality, and actively seeking an entry-level role to contribute to production-ready systems.',
};

const skillGroups = [
  { title: 'Programming Languages', items: ['Python', 'JavaScript'] },
  { title: 'Web Technologies', items: ['HTML', 'CSS', 'React (basic)'] },
  {
    title: 'Frameworks',
    items: ['Django', 'Django REST Framework'],
  },
  { title: 'Databases', items: ['MySQL', 'SQLite'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
  { title: 'Concepts', items: ['OOP', 'REST APIs', 'MVC/MVT Architecture'] },
];

const projects = [
  {
    title: 'E-Commerce Web Application',
    stack: 'Django',
    icon: ShoppingCart,
    points: [
      'Built a full-stack e-commerce platform with user authentication, product listing, and a cart flow.',
      'Implemented CRUD operations, order placement, and database integration through Django ORM.',
      'Optimized backend queries and followed RESTful and MVC/MVT design principles.',
    ],
  },
  {
    title: 'Student Management System',
    stack: 'Python, Django, SQLite',
    icon: BookOpenText,
    points: [
      'Built a web application to manage student records and streamline record updates.',
      'Implemented authentication and complete CRUD functionality for student data.',
    ],
  },
];

const education = [
  {
    degree: 'B.Tech in Computer Science',
    school: 'Amrita Sai Institute of Science and Technology',
    year: '2020 - 2024',
    score: 'CGPA: 7.76',
    icon: GraduationCap,
  },
  {
    degree: 'Intermediate (MPC)',
    school: 'Sri Gayatri Junior College',
    year: '2018 - 2020',
    score: 'CGPA: 6.45',
    icon: BookOpenText,
  },
  {
    degree: 'SSC',
    school: 'D.A.V. Public School',
    year: '2018',
    score: 'CGPA: 7.8',
    icon: School,
  },
];

const certifications = [
  'Full Stack Python Development - Python Life',
  'Data Structures and Algorithms using Java (07/2022 - 10/2022), Elite Certificate from Swayam NPTEL',
];

const highlights = [
  'Django + DRF',
  'REST API Design',
  'Database-Driven Apps',
  'React UI Foundations',
];

const skillIcons = {
  'Programming Languages': Code2,
  'Web Technologies': MonitorSmartphone,
  Frameworks: Boxes,
  Databases: Database,
  Tools: Wrench,
  Concepts: BrainCircuit,
};

function App() {
  const profileMeta = [
    { icon: MapPin, label: profile.location },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  ];

  const contactLinks = [
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  ];

  return (
    <div className="portfolio-page" id="top">
      <div className="bg-orb orb-a" aria-hidden="true" />
      <div className="bg-orb orb-b" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <header className="floating-nav reveal delay-1 glow-target">
        <a className="brand glow-target" href="#top">
          <Hexagon size={16} aria-hidden="true" />
          <span>TMPK</span>
        </a>
        <nav>
          <a className="nav-link glow-target" href="#about">
            <UserRound size={14} aria-hidden="true" />
            <span>About</span>
          </a>
          <a className="nav-link glow-target" href="#skills">
            <Code2 size={14} aria-hidden="true" />
            <span>Skills</span>
          </a>
          <a className="nav-link glow-target" href="#projects">
            <FolderGit2 size={14} aria-hidden="true" />
            <span>Projects</span>
          </a>
          <a className="nav-link glow-target" href="#contact">
            <Mail size={14} aria-hidden="true" />
            <span>Contact</span>
          </a>
        </nav>
      </header>

      <main className="stage">
        <aside className="identity-card reveal delay-2 glow-target">
          <p className="kicker glow-target">
            <Sparkles size={13} aria-hidden="true" />
            <span>Open to Entry-Level Software Roles</span>
          </p>
          <h1 className="glitch-title" data-text={profile.name}>
            {profile.name}
          </h1>
          <p className="role">
            <TerminalSquare size={16} aria-hidden="true" />
            <span>{profile.role}</span>
          </p>

          <div className="highlight-wrap">
            {highlights.map((item) => (
              <span key={item} className="glow-target">
                <Sparkles size={11} aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          <ul className="profile-list">
            {profileMeta.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="glow-target">
                  <Icon size={14} aria-hidden="true" />
                  {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
                </li>
              );
            })}
          </ul>

          <div className="profile-actions">
            <a className="btn btn-primary glow-target" href="#projects">
              <Rocket size={15} aria-hidden="true" />
              <span>View Projects</span>
            </a>
            <a className="btn btn-secondary glow-target" href={`mailto:${profile.email}`}>
              <Send size={15} aria-hidden="true" />
              <span>Hire Me</span>
            </a>
          </div>
        </aside>

        <div className="content-stack">
          <section className="panel intro-panel reveal delay-3 glow-target" id="about">
            <p className="eyebrow">
              <UserRound size={13} aria-hidden="true" />
              <span>Profile</span>
            </p>
            <h2>Building practical web applications with Python and React.</h2>
            <p>{profile.summary}</p>
          </section>

          <section className="panel reveal delay-4 glow-target" id="skills">
            <div className="panel-head">
              <p className="eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Skills</span>
              </p>
              <h2>Technical Stack</h2>
            </div>
            <div className="skill-grid">
              {skillGroups.map((group) => {
                const SkillIcon = skillIcons[group.title] ?? Cpu;
                return (
                  <article key={group.title} className="skill-tile glow-target">
                    <h3>
                      <SkillIcon size={15} aria-hidden="true" />
                      <span>{group.title}</span>
                    </h3>
                    <div className="chip-wrap">
                      {group.items.map((item) => (
                        <span key={item} className="chip glow-target">
                          <ShieldCheck size={11} aria-hidden="true" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel reveal delay-5 glow-target" id="projects">
            <div className="panel-head">
              <p className="eyebrow">
                <FolderGit2 size={13} aria-hidden="true" />
                <span>Projects</span>
              </p>
              <h2>Work Samples</h2>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => {
                const ProjectIcon = project.icon;
                return (
                  <article key={project.title} className="project-card glow-target">
                    <div className="project-top">
                      <span className="project-index">
                        <ProjectIcon size={15} aria-hidden="true" />
                        <span>{`0${index + 1}`}</span>
                      </span>
                      <span className="stack-badge glow-target">
                        <Cpu size={12} aria-hidden="true" />
                        <span>{project.stack}</span>
                      </span>
                    </div>
                    <h3>
                      <BriefcaseBusiness size={15} aria-hidden="true" />
                      <span>{project.title}</span>
                    </h3>
                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel reveal delay-6 glow-target" id="education">
            <div className="panel-head">
              <p className="eyebrow">
                <GraduationCap size={13} aria-hidden="true" />
                <span>Education</span>
              </p>
              <h2>Academic Background</h2>
            </div>
            <div className="timeline">
              {education.map((item) => {
                const EducationIcon = item.icon;
                return (
                  <article key={item.degree} className="timeline-item glow-target">
                    <h3>
                      <EducationIcon size={15} aria-hidden="true" />
                      <span>{item.degree}</span>
                    </h3>
                    <p>{item.school}</p>
                    <p>{item.year}</p>
                    <p>{item.score}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel reveal delay-7 glow-target" id="certifications">
            <div className="panel-head">
              <p className="eyebrow">
                <BadgeCheck size={13} aria-hidden="true" />
                <span>Credentials</span>
              </p>
              <h2>Certifications</h2>
            </div>
            <ul className="cert-list">
              {certifications.map((certification) => (
                <li key={certification} className="glow-target">
                  <BadgeCheck size={15} aria-hidden="true" />
                  <span>{certification}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel contact-panel reveal delay-8 glow-target" id="contact">
            <p className="eyebrow">
              <Mail size={13} aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h2>Let us build something useful together.</h2>
            <p>
              I am available for full-time opportunities in Python full stack
              development.
            </p>
            <div className="contact-links">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="glow-target"
                    target={item.label === 'Email' ? undefined : '_blank'}
                    rel={item.label === 'Email' ? undefined : 'noreferrer'}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
