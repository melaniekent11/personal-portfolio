import ProjectCard from '../components/ProjectCard';

import filmit from '../assets/FilmIT.png';
import pathify from '../assets/Pathify.png';
import penpath from '../assets/penpath.png';
import ucf from '../assets/UCFredesign.png';

function Projects() {
  const projects = [
  {
    title: 'Filmit App',
    description: 'A platform connecting film students and creatives with opportunities and collaboration tools.',
    image: filmit,
    liveLink: 'https://readymag.website/u477030441/6110648/filmit/',
    repoLink: ''
  },
  {
    title: 'Pathify UX Research',
    description: 'A usability and research project analyzing student navigation and improving user experience.',
    image: pathify,
    liveLink: 'https://readymag.website/u477030441/6110648/user-experience/',
    repoLink: ''
  },
  {
    title: 'PenPath',
    description: 'An educational app and device concept designed to help K-5 students learn cursive writing.',
    image: penpath,
    liveLink: 'https://readymag.website/u477030441/6110648/penpath/',
    repoLink: ''
  },
  {
    title: 'UCF Student Center Redesign',
    description: 'A UX redesign project focused on improving navigation and usability in the UCF student portal.',
    image: ucf,
    liveLink: 'https://readymag.website/u477030441/6110648/classic-to-fluid/',
    repoLink: ''
  }
];

  return (
    <section className="page-section container">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;