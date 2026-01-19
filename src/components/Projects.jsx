const Projects = () => {
  const projects = [
    {
      title: 'Project Title 1',
      description: 'Brief description of the project, the problem it solves, and the approach taken. Highlight key technical achievements and outcomes.',
      technologies: ['Python', 'MATLAB', 'CAD', 'CFD'],
      github: '#',
      image: null,
    },
    {
      title: 'Project Title 2',
      description: 'Another project description showcasing engineering skills, problem-solving approach, and technical depth in aerospace applications.',
      technologies: ['Arduino', 'C++', 'Sensors', 'Data Analysis'],
      github: '#',
      image: null,
    },
    {
      title: 'Project Title 3',
      description: 'Description of research project or engineering challenge, emphasizing innovation and technical rigor in aerospace engineering.',
      technologies: ['Simulink', 'Aerodynamics', 'Simulation', 'Python'],
      github: '#',
      image: null,
    },
  ];

  return (
    <section id="projects" className="section-padding bg-warm-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border-2 border-pink-muted p-6 hover:border-pink-accent hover:shadow-lg transition-all duration-300"
            >
              {project.image && (
                <div className="w-full h-48 bg-pink-muted rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-slate-muted text-sm">Project Image</span>
                </div>
              )}
              <h3 className="text-2xl font-semibold text-charcoal mb-3">
                {project.title}
              </h3>
              <p className="text-lavender-gray mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-pink-muted text-charcoal text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-accent hover:text-pink-hover font-medium transition-colors duration-200"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
