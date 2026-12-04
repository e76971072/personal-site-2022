import ProjectCard, { FeaturedProject } from '../components/ProjectCard';
import LearningHub from '../components/LearningHub';
import ProductTour from '../components/ProductTour';
import usePageTitle from '../components/usePageTitle';
import projects from '../data/projects';

export default function Projects() {
  usePageTitle('Work');
  // Products in progress (Delta Budget, then DeltaDesk), each with its own tour.
  const featured = projects.filter((p) => p.building || p.featured);
  const rest = projects.filter((p) => !p.featured && !p.building);

  return (
    <div className="frame page">
      <header className="page-head reveal">
        <p className="eyebrow mono">Work</p>
        <h1 data-testid="heading">Projects</h1>
        <p className="page-lead">
          What I&apos;m building now, and the projects that got me here.
        </p>
      </header>
      {featured.map((p) => (
        <div key={p.title} className="product-block">
          <FeaturedProject project={p} showImage={!p.building} />
          {p.screens && <ProductTour screens={p.screens} url={new URL(p.links[0].href).host} name={p.title} />}
          {p.learning && <LearningHub learning={p.learning} />}
        </div>
      ))}
      <div className="project-grid project-grid--spaced">
        {rest.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </div>
  );
}
