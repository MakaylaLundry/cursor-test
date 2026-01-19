const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming',
      skills: ['Python', 'MATLAB', 'C++', 'JavaScript', 'SQL'],
    },
    {
      category: 'Engineering Tools',
      skills: ['SolidWorks', 'ANSYS', 'Simulink', 'AutoCAD', 'CFD Software'],
    },
    {
      category: 'Hardware',
      skills: ['Arduino', 'Raspberry Pi', 'Sensors', 'Data Acquisition'],
    },
    {
      category: 'Research Skills',
      skills: ['Data Analysis', 'Technical Writing', 'Experimental Design', 'Simulation'],
    },
  ];

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Skills
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-warm-white rounded-lg border-2 border-pink-muted p-6 hover:border-pink-accent transition-colors duration-300"
            >
              <h3 className="text-xl font-semibold text-charcoal mb-4 pb-2 border-b border-pink-accent">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-pink-muted text-charcoal rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
