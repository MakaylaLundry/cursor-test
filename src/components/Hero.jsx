const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center section-padding pt-32">
      <div className="container-max text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal mb-6">
          [Your Name]
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-slate-muted mb-8">
          Aerospace Engineering Student
        </h2>
        <p className="text-lg md:text-xl text-lavender-gray max-w-2xl mx-auto mb-12 leading-relaxed">
          Passionate about aerospace systems, research, and sustainable engineering solutions. 
          Exploring the intersection of innovation and precision in aerospace technology.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('#projects')}
            className="px-8 py-3 bg-pink-accent text-charcoal font-semibold rounded-lg hover:bg-pink-hover transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection('#resume')}
            className="px-8 py-3 border-2 border-pink-accent text-charcoal font-semibold rounded-lg hover:bg-pink-muted transition-colors duration-200"
          >
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
