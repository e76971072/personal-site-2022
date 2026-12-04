import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProjectCard, { FeaturedProject } from '../components/ProjectCard';
import SectionHead from '../components/SectionHead';
import LearningHub from '../components/LearningHub';
import ProductTour from '../components/ProductTour';
import ScrollText from '../components/ScrollText';
import { ExperienceList } from '../components/ResumeParts';
import usePageTitle from '../components/usePageTitle';
import profile from '../data/profile';
import projects from '../data/projects';
import photo from '../data/resume/pics/profile.jpeg';

const yearsInIndustry = Math.floor((Date.now() - new Date('2019-02-01')) / (365.25 * 24 * 3600 * 1000));
const tags = ['Python', 'React', 'Data systems'];

export default function Home() {
  usePageTitle();
  const featured = projects.find((p) => p.featured);
  const building = projects.filter((p) => p.building);
  const others = projects.filter((p) => !p.featured && !p.building).slice(0, 3);
  const [first, ...rest] = profile.name.split(' ');

  return (
    <>
      <section className="hero frame">
        <div className="hero-left">
          <p className="hero-role reveal" aria-hidden="true">Software<br />Engineer</p>
          <ul className="chips reveal" aria-label="Focus">
            {tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <figure className="hero-photo reveal">
            <span className="tick" aria-hidden="true" />
            <img src={photo} alt={profile.name} width="400" height="400" />
          </figure>
          <div className="hero-note reveal">
            <Icon name="arrowRight" size={20} />
            <p className="mono-caps">
              {profile.role} with {yearsInIndustry}+ years.<br />
              Data pipelines, backend services<br />
              and web apps, end to end.
            </p>
          </div>
          <p className="mono-caps faint hero-credit">Design &amp; code by {first}</p>
        </div>

        <div className="hero-right">
          <div className="hero-top reveal">
            <a href="#work" className="status"><span className="dot" /> Building {featured.title}</a>
            <p className="mono-caps">01/</p>
            <p className="mono-caps muted">
              M.S. Computer Science,<br /><span className="school school--bold">University of Illinois</span>
            </p>
          </div>

          <div className="hero-bottom">
            <div className="reveal">
              <p className="mono-caps">{profile.headline}</p>
              <p className="mono-caps muted hero-sub">
                Outside work I build {featured.title},<br />
                a market analytics and learning platform.
              </p>
            </div>
            <h1 className="hero-name reveal" data-testid="heading">
              <span>{first}</span>{' '}<span>{rest.join(' ')}</span>
            </h1>
            <p className="mono-caps muted reveal">{new Date().getFullYear()} Portfolio</p>
            <a href="#work" className="pill-btn reveal">
              Selected work <Icon name="arrowDownRight" size={13} />
            </a>
          </div>
        </div>
      </section>

      <ScrollText
        label="02/ Approach"
        text="Good software disappears. You just notice that everything is fast, clear and does exactly what you expect. That's what I build, from data pipelines to the pixels on screen."
      />

      {building.map((p) => (
        <section key={p.title} className="section frame" id="work">
          <SectionHead label="03/ Now building" title={p.title} />
          <FeaturedProject project={p} hideTitle />
          <ProductTour screens={p.screens} url={new URL(p.links[0].href).host} name={p.title} />
        </section>
      ))}

      <section className="section frame" id={building.length ? undefined : 'work'}>
        <SectionHead label="04/ Now building" title={featured.title} />
        <FeaturedProject project={featured} showImage hideTitle />
        {featured.screens && <ProductTour screens={featured.screens} url="deltadesks.com" name={featured.title} />}
        {featured.learning && <LearningHub learning={featured.learning} />}
      </section>

      <section className="section frame">
        <SectionHead label="05/ Earlier work" title="Projects">
          <Link to="/projects" className="pill-btn">
            All projects <Icon name="arrowUpRight" size={13} />
          </Link>
        </SectionHead>
        <div className="project-grid">
          {others.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </section>

      <section className="section frame">
        <SectionHead label="06/ Experience" title="Where I've worked">
          <Link to="/resume" className="pill-btn">
            Full résumé <Icon name="arrowUpRight" size={13} />
          </Link>
        </SectionHead>
        <ExperienceList />
      </section>

      <section className="section frame">
        <div className="cta reveal">
          <p className="mono-caps muted">07/ Contact</p>
          <h2>Let&apos;s build something.</h2>
          <div className="cta-row">
            <p className="mono-caps muted">
              New roles, side projects or a good<br />engineering conversation. Inbox open.
            </p>
            <a href={`mailto:${profile.email}`} className="pill-btn pill-btn--solid">
              Email me <Icon name="arrowUpRight" size={13} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
