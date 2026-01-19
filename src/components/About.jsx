const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <div className="flex justify-center md:justify-start">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-lg bg-pink-muted border-2 border-pink-accent flex items-center justify-center overflow-hidden">
              <span className="text-slate-muted text-sm">Professional Photo</span>
            </div>
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <p className="text-lg text-charcoal leading-relaxed">
              I am an aerospace engineering student with a deep passion for advancing 
              aerospace systems and sustainable engineering practices. My academic journey 
              has been focused on understanding the complexities of aerospace design, 
              propulsion systems, and computational fluid dynamics.
            </p>
            <p className="text-lg text-charcoal leading-relaxed">
              Currently, I am engaged in research that explores innovative solutions 
              for next-generation aerospace technologies, with a particular interest in 
              reducing environmental impact while maintaining performance standards.
            </p>
            
            {/* Quick Facts */}
            <div className="pt-6 border-t border-pink-muted">
              <h3 className="text-xl font-semibold text-charcoal mb-4">Quick Facts</h3>
              <ul className="space-y-2 text-lavender-gray">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-pink-accent rounded-full mr-3"></span>
                  Location: [Your Location]
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-pink-accent rounded-full mr-3"></span>
                  Institution: [Your University]
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-pink-accent rounded-full mr-3"></span>
                  Focus Areas: Aerospace Systems, Research, Sustainability
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
