import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { ExperienceList, EducationList, SkillsGrid } from '../components/ResumeParts';
import usePageTitle from '../components/usePageTitle';
import profile from '../data/profile';

export default function Resume() {
  usePageTitle('Experience');

  return (
    <div className="frame page">
      <header className="page-head page-head--row reveal">
        <div>
          <p className="eyebrow mono">Experience</p>
          <h1 data-testid="heading">Résumé</h1>
          <p className="page-lead">{profile.role} · {profile.company}</p>
        </div>
        <Link to="/contact" className="pill-btn pill-btn--solid">
          Request my résumé <Icon name="arrowUpRight" size={13} />
        </Link>
      </header>

      <section className="section section--tight">
        <SectionHead label="01/ Work history" title="Experience" />
        <ExperienceList />
      </section>

      <section className="section section--tight">
        <SectionHead label="02/ School" title="Education" />
        <EducationList />
      </section>

      <section className="section section--tight">
        <SectionHead label="03/ Toolbox" title="Skills & tools" />
        <SkillsGrid />
      </section>
    </div>
  );
}
