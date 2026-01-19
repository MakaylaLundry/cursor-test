import { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Integrate with your backend or email service (e.g., Formspree, EmailJS, etc.)
    // Example with mailto fallback:
    const mailtoLink = `mailto:your.email@example.com?subject=Contact from Portfolio&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="section-padding bg-warm-white">
      <div className="container-max">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 text-center">
          Contact
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-charcoal mb-6">
                  Get in Touch
                </h3>
                <p className="text-lavender-gray mb-8 leading-relaxed">
                  I'm always interested in discussing aerospace engineering projects, 
                  research opportunities, and collaborations. Feel free to reach out!
                </p>
              </div>
              
              <div className="space-y-4">
                <a
                  href="mailto:your.email@example.com"
                  className="flex items-center text-charcoal hover:text-pink-hover transition-colors duration-200 group"
                >
                  <FaEnvelope className="mr-4 text-pink-accent group-hover:text-pink-hover" size={20} />
                  <span>your.email@example.com</span>
                </a>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-charcoal hover:text-pink-hover transition-colors duration-200 group"
                >
                  <FaGithub className="mr-4 text-pink-accent group-hover:text-pink-hover" size={20} />
                  <span>github.com/yourusername</span>
                </a>
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-charcoal hover:text-pink-hover transition-colors duration-200 group"
                >
                  <FaLinkedin className="mr-4 text-pink-accent group-hover:text-pink-hover" size={20} />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-pink-muted rounded-lg focus:border-pink-accent focus:outline-none transition-colors duration-200 bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-pink-muted rounded-lg focus:border-pink-accent focus:outline-none transition-colors duration-200 bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-pink-muted rounded-lg focus:border-pink-accent focus:outline-none transition-colors duration-200 bg-white resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-pink-accent text-charcoal font-semibold rounded-lg hover:bg-pink-hover transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
