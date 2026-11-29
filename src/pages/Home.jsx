import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProjectCard, { FeaturedProject } from '../components/ProjectCard';
import SectionHead from '../components/SectionHead';
import LearningHub from '../components/LearningHub';
import ProductTour from '../components/ProductTour';
import { ExperienceList, EducationList, SkillsGrid } from '../components/ResumeParts';
import usePageTitle from '../components/usePageTitle';
import profile from '../data/profile';
import projects from '../data/projects';
import photo from '../data/resume/pics/profile.jpeg';

const yearsInIndustry = Math.floor((Date.now() - new Date('2019-02-01')) / (365.25 * 24 * 3600 * 1000));

const stats = [
  { value: `${yearsInIndustry}+`, label: 'years building software' },
  { value: String(projects.length), label: 'projects shipped' },
  { value: 'M.S. Computer Science', label: 'University of Illinois at Urbana-Champaign, Dec 2025', wide: true },
];

export default function Home() {
  usePageTitle();
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured).slice(0, 3);

  return (
    <>
      <section className="hero container">
        <div className="bento">
          <div className="bento-card bento-intro reveal">
            <p className="hero-kicker"><span className="dot" /> Senior software engineer · {profile.company}</p>
            <h1 className="hero-title" data-testid="heading">{profile.name}</h1>
            <p className="hero-sub">
              I build scalable systems for financial services at {profile.company}, and
              {' '}<a href="https://deltadesks.com" target="_blank" rel="noreferrer">DeltaDesk</a>, an analytics and
              quantitative research platform for every investor.
            </p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn--light">
                View my work <Icon name="arrowRight" size={16} />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Get in touch
              </Link>
              <div className="hero-socials">
                {profile.socials.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                    <Icon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <figure className="bento-card bento-photo reveal">
            <img src={photo} alt={profile.name} width="400" height="400" />
            <figcaption>
              <strong>{profile.name}</strong>
              <span>{profile.role} · {profile.company}</span>
            </figcaption>
          </figure>

          {stats.map((s, i) => (
            <div key={s.label} className={`bento-card bento-stat bento-stat--${i + 1} reveal${s.wide ? ' bento-stat--wide' : ''}`}>
              <p className="bento-value">{s.value}</p>
              <p className="bento-label">{s.label}</p>
            </div>
          ))}

          <a href="#work" className="bento-card bento-product reveal">
            <div className="bento-product-text">
              <p className="hero-kicker"><span className="dot" /> Live · {featured.year}</p>
              <h2>{featured.title}</h2>
              <p className="muted">{featured.tagline}</p>
              <span className="link-arrow">See the product tour <Icon name="arrowRight" size={14} /></span>
            </div>
            <img src="/images/projects/deltadesk/backtest-equity.png" alt="" loading="lazy" />
          </a>
        </div>
      </section>

      <section className="section container" id="work">
        <SectionHead label="Featured" title="What I'm building now" />
        <FeaturedProject project={featured} />
        {featured.screens && <ProductTour screens={featured.screens} url="deltadesks.com" />}
        {featured.learning && <LearningHub learning={featured.learning} />}
      </section>

      <section className="section container">
        <SectionHead label="Projects" title="Selected work">
          <Link to="/projects" className="link-arrow">
            All projects <Icon name="arrowRight" size={14} />
          </Link>
        </SectionHead>
        <div className="project-grid">
          {others.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </section>

      <section className="section container">
        <SectionHead label="Experience" title="Where I've worked">
          <Link to="/resume" className="link-arrow">
            Full experience <Icon name="arrowRight" size={14} />
          </Link>
        </SectionHead>
        <ExperienceList />
      </section>

      <section className="section container">
        <SectionHead label="Education" title="Education" />
        <EducationList />
      </section>

      <section className="section container">
        <SectionHead label="Toolbox" title="Skills & tools" />
        <SkillsGrid />
      </section>

      <section className="section container">
        <div className="cta reveal">
          <p className="section-index mono">Contact</p>
          <h2>Let&apos;s build something together.</h2>
          <p className="muted">
            Fintech, quantitative research, side projects or new roles: my inbox is open.
          </p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="btn btn--light">
              <Icon name="email" size={16} /> {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
