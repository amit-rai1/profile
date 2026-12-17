import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Download,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Printer,
} from "lucide-react";
import {
  education,
  experiences,
  profile,
  research,
  skills,
  teaching,
} from "./data/portfolio.js";

const navigation = [
  ["Summary", "#summary"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Teaching", "#teaching"],
  ["Research", "#research"],
];

const profileLinks = [
  { label: "LinkedIn", url: profile.linkedin },
  { label: "GitHub", url: profile.github },
].filter(({ url }) => url && !url.includes("your-"));

function SectionHeading({ label, title }) {
  return (
    <div className="resume-section-heading">
      <span>{label}</span>
      <h2>{title}</h2>
    </div>
  );
}

function Header() {
  return (
    <header className="page-header">
      <div className="page-header-inner">
        <a className="page-brand" href="#top" aria-label={`${profile.name} résumé home`}>
          <span className="brand-monogram">A</span>
          <span>{profile.name}<small>Resume</small></span>
        </a>
        <nav className="page-nav" aria-label="Résumé sections">
          {navigation.map(([label, href]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
        <button className="print-button" type="button" onClick={() => window.print()}>
          <Printer size={16} />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </header>
  );
}

function Sidebar() {
  const hasEmail = profile.email && !profile.email.includes("example.com");

  return (
    <aside className="resume-sidebar" aria-label="Profile and skills">
      <div className="identity">
        <img className="profile-photo" src={profile.portraitImage} alt={`Portrait of ${profile.name}`} />
        <p className="sidebar-eyebrow">CURRICULUM VITAE</p>
        <h1>{profile.name}</h1>
        <p className="sidebar-role">Assistant Professor<br />Full Stack Developer<br />Technical Trainer</p>
      </div>

      <section className="sidebar-section" aria-labelledby="contact-heading">
        <h2 className="sidebar-heading" id="contact-heading">Contact</h2>
        <ul className="contact-list">
          <li><MapPin size={15} /><span>{profile.location}</span></li>
          {hasEmail && <li><Mail size={15} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>}
          {profileLinks.map(({ label, url }) => (
            <li key={label}>
              <Link2 size={15} />
              <a href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={12} /></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sidebar-section skills-section" id="skills" aria-labelledby="skills-heading">
        <h2 className="sidebar-heading" id="skills-heading">Technical Skills</h2>
        {skills.map((category) => (
          <div className="skill-group" key={category.name}>
            <h3>{category.name}</h3>
            <p>{category.items.join(" · ")}</p>
          </div>
        ))}
      </section>

      <div className="sidebar-note">
        <Code2 size={15} />
        <span>Teaching thoughtfully. Building with purpose.</span>
      </div>
    </aside>
  );
}

function Experience() {
  return (
    <section className="resume-section" id="experience">
      <SectionHeading label="CAREER" title="Experience" />
      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-item" key={item.role}>
            <div className="experience-heading">
              <div>
                <h3>{item.role}</h3>
                <p className="experience-org">{item.organization}<span> · </span>{item.location}</p>
              </div>
              {item.dates && item.dates !== "Add dates" && (
                <span className="experience-date">{item.dates}</span>
              )}
            </div>
            <p className="experience-description">{item.description}</p>
            {item.current && <span className="current-role"><i /> CURRENT ROLE</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="resume-section" id="education">
      <SectionHeading label="ACADEMIC BACKGROUND" title="Education" />
      <div className="education-list">
        {education.map((item) => (
          <article className="education-item" key={item.short}>
            <span className="education-year">{item.year}</span>
            <div>
              <h3>{item.degree} <span>({item.short})</span></h3>
              <p>{item.institution}</p>
              <small>{item.focus}</small>
            </div>
            <GraduationCap className="education-icon" size={19} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Teaching() {
  return (
    <section className="resume-section" id="teaching">
      <SectionHeading label="ACADEMIC FOCUS" title="Teaching Areas" />
      <ul className="topic-list">
        {teaching.map((subject) => <li key={subject}><BookOpen size={14} />{subject}</li>)}
      </ul>
    </section>
  );
}

function Research() {
  return (
    <section className="resume-section" id="research">
      <SectionHeading label="AREAS OF INTEREST" title="Research Interests" />
      <ul className="research-list">
        {research.map((item) => <li key={item.number}>{item.title}</li>)}
      </ul>
    </section>
  );
}

function ResumeContent() {
  return (
    <div className="resume-content">
      <section className="resume-section summary-section" id="summary">
        <SectionHeading label="PROFILE" title="Professional Summary" />
        <p className="summary-copy">
          Assistant Professor, full stack developer, and technical trainer with nearly three years
          of teaching and training experience. Experienced in web applications, REST APIs, and
          database-driven software, with a focus on practical computer science education.
        </p>
        <div className="summary-facts">
          <span><BriefcaseBusiness size={15} /> Teaching &amp; development</span>
          <span><MapPin size={15} /> {profile.location}</span>
        </div>
      </section>
      <Experience />
      <Education />
      <Teaching />
      <Research />
      <a className="download-link" href={profile.cvPath} download>
        <Download size={15} /> Download résumé text
      </a>
    </div>
  );
}

export default function App() {
  return (
    <div className="resume-app" id="top">
      <Header />
      <main className="resume-page">
        <Sidebar />
        <ResumeContent />
      </main>
      <footer className="page-footer">
        <span>{profile.name}</span>
        <span>Curriculum Vitae</span>
      </footer>
    </div>
  );
}
