import React, { useState, useRef } from 'react';
import { Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Linkedin, Github } from './Icons.jsx';
import emailjs from '@emailjs/browser';

function Contact() {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }

    setStatus('submitting');

    emailjs.sendForm(
      import.meta.env.VITE_SERVICE_ID,
      import.meta.env.VITE_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_PUBLIC_KEY
    )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      })
      .catch((error) => {
        console.error('FAILED...', error);
        setStatus('error');

        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-transparent relative">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16 reveal-element">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl tracking-tight mb-4 transition-colors duration-500 text-primary">Get In Touch</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="max-w-xl mx-auto text-base sm:text-lg transition-colors duration-500 font-medium text-secondary">
            Have an exciting project or job opportunity? Send a message below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          <div className="lg:col-span-5 flex flex-col justify-between reveal-element">
            <div>
              <h3 className="font-poppins font-semibold text-2xl mb-6 transition-colors duration-500 text-primary">Contact Information</h3>
              <p className="text-sm sm:text-base leading-relaxed mb-8 transition-colors duration-500 font-medium text-secondary">
                Feel free to contact me directly using the information below or by submitting the contact form. I try my best to respond within 24 hours.
              </p>

              <div className="space-y-6">

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 border group-hover:bg-accent-hover group-hover:text-button-text bg-card text-accent border-line">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold font-poppins uppercase tracking-wider text-secondary">Email</span>
                    <a
                      href="mailto:Divyashishnegi@gmail.com"
                      className="font-medium transition-colors break-all text-primary hover:text-accent-hover"
                    >
                      Divyashishnegi@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 border group-hover:bg-accent-hover group-hover:text-button-text bg-card text-accent border-line">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold font-poppins uppercase tracking-wider text-secondary">LinkedIn</span>
                    <a
                      href="https://www.linkedin.com/in/divyashish-negi-72641831b"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium transition-colors break-all text-primary hover:text-accent-hover"
                    >
                      linkedin.com/in/divyashish-negi-72641831b
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 border group-hover:bg-accent-hover group-hover:text-button-text bg-card text-accent border-line">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold font-poppins uppercase tracking-wider text-secondary">GitHub</span>
                    <a
                      href="https://github.com/helium900"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium transition-colors break-all text-primary hover:text-accent-hover"
                    >
                      github.com/helium900
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 border group-hover:bg-accent-hover group-hover:text-button-text bg-card text-accent border-line">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold font-poppins uppercase tracking-wider text-secondary">Mobile Number</span>
                    <a
                      href="tel:+917357644803"
                      className="font-medium transition-colors text-primary hover:text-accent-hover"
                    >
                      +91 7357644803
                    </a>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-12 p-5 border rounded-2xl hidden lg:block transition-all duration-500 bg-card border-line">
              <p className="text-xs leading-relaxed transition-colors duration-500 text-secondary">
                <span className="font-semibold">💡 Recruiter Tip:</span> You can also view my live repositories, contributions, and active branches by visiting my GitHub account directly.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 reveal-element" style={{ transitionDelay: '150ms' }}>
            <form ref={form} onSubmit={handleSubmit} className="p-8 rounded-2xl border space-y-6 transition-all duration-500 bg-card border-line">

              <div className="flex flex-col">
                <label htmlFor="name" className="font-poppins text-xs font-semibold mb-2 uppercase tracking-wide transition-colors duration-500 text-secondary">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 font-medium placeholder:text-secondary bg-page border-line text-primary"
                  placeholder="Name"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="font-poppins text-xs font-semibold mb-2 uppercase tracking-wide transition-colors duration-500 text-secondary">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 font-medium placeholder:text-secondary bg-page border-line text-primary"
                  placeholder="Name@gmail.com"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="message" className="font-poppins text-xs font-semibold mb-2 uppercase tracking-wide transition-colors duration-500 text-secondary">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 font-medium placeholder:text-secondary resize-none bg-page border-line text-primary"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 action font-poppins font-semibold text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    Sending Message
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-button-text inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {status === 'success' && (
                <div id="form-success" className="p-4 border text-xs sm:text-sm rounded-xl flex items-center gap-3 transition-colors duration-500 bg-page border-line text-primary">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span>Thank you! Your message has been sent successfully. I'll get back to you shortly.</span>
                </div>
              )}

              {status === 'error' && (
                <div id="form-error" className="p-4 border text-xs sm:text-sm rounded-xl flex items-center gap-3 transition-colors duration-500 bg-page border-accent text-primary">
                  <AlertCircle className="w-5 h-5 text-accent shrink-0" />
                  <span>Oops! Something went wrong. Please fill out all fields and try again.</span>
                </div>
              )}

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
