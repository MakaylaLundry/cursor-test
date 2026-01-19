const Research = () => {
  const experiences = [
    {
      title: 'Research Paper Title',
      organization: 'University Research Lab',
      timeframe: '2023 - Present',
      description: [
        'Conducted computational fluid dynamics analysis for aerospace applications',
        'Published findings in peer-reviewed journal',
      ],
    },
    {
      title: 'Engineering Club Leadership',
      organization: 'Aerospace Engineering Society',
      timeframe: '2022 - 2024',
      description: [
        'Led team of 15 students in rocketry competition project',
        'Coordinated design reviews and testing protocols',
      ],
    },
    {
      title: 'Aerospace Competition',
      organization: 'National Engineering Competition',
      timeframe: '2023',
      description: [
        'Designed and tested propulsion system for competition entry',
        'Achieved top 10 placement in national rankings',
      ],
    },
    {
      title: 'Internship / Mentorship',
      organization: 'Aerospace Industry Partner',
      timeframe: 'Summer 2023',
      description: [
        'Worked on structural analysis and design optimization',
        'Collaborated with engineering team on real-world projects',
      ],
    },
  ];

  return (
    <section id="research" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Research & Experience
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 pb-8 border-l-2 border-pink-accent last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-pink-accent rounded-full border-2 border-white"></div>
                <div className="bg-warm-white p-6 rounded-lg border border-pink-muted">
                  <h3 className="text-2xl font-semibold text-charcoal mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-pink-accent font-medium mb-1">
                    {exp.organization}
                  </p>
                  <p className="text-slate-muted text-sm mb-4">{exp.timeframe}</p>
                  <ul className="space-y-2">
                    {exp.description.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-lavender-gray flex items-start"
                      >
                        <span className="text-pink-accent mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
