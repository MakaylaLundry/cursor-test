const Resume = () => {
  const handleDownload = () => {
    // In production, replace with actual PDF file path
    // Example: window.open('/resume.pdf', '_blank');
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Update this path to your actual resume PDF
    link.download = 'resume.pdf';
    link.click();
  };

  return (
    <section id="resume" className="section-padding bg-warm-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Resume
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border-2 border-pink-muted p-8 md:p-12">
            <div className="flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-full h-[500px] bg-pink-muted rounded-lg mb-6 flex items-center justify-center border border-pink-accent">
                <div className="text-center">
                  <p className="text-slate-muted mb-4">Resume PDF Preview</p>
                  <p className="text-sm text-lavender-gray">
                    Embed your resume PDF here or use an iframe
                  </p>
                </div>
              </div>
              <button
                onClick={handleDownload}
                className="px-8 py-3 bg-pink-accent text-charcoal font-semibold rounded-lg hover:bg-pink-hover transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                Download Resume (PDF)
              </button>
            </div>
          </div>
          
          {/* Alternative: Uncomment to use iframe for PDF embedding */}
          {/* 
          <div className="bg-white rounded-lg border-2 border-pink-muted p-8 md:p-12">
            <iframe
              src="/resume.pdf"
              className="w-full h-[800px] rounded-lg border border-pink-accent"
              title="Resume PDF"
            ></iframe>
            <div className="mt-6 text-center">
              <button
                onClick={handleDownload}
                className="px-8 py-3 bg-pink-accent text-charcoal font-semibold rounded-lg hover:bg-pink-hover transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                Download Resume (PDF)
              </button>
            </div>
          </div>
          */}
        </div>
      </div>
    </section>
  );
};

export default Resume;
