// import { useState } from 'react';
// import type { FormEvent } from 'react';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { Mail, Send, MapPin, Phone } from 'lucide-react';
// import { socialLinks } from '../data/constants';
// import SectionHeading from '../components/SectionHeading';

// const Contact = () => {
//   const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: '',
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     const mailtoLink = `mailto:mustafa.dev9948@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
//       `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
//     )}`;
//     window.open(mailtoLink, '_blank');
//     setSubmitted(true);
//     setTimeout(() => setSubmitted(false), 3000);
//   };

//   return (
//     <section id="contact" className="py-20 lg:py-28 bg-white">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <SectionHeading
//           title="Get In Touch"
//           subtitle="Let's connect and discuss opportunities"
//         />

//         <div ref={ref} className="mt-12 lg:mt-16 grid lg:grid-cols-5 gap-12">
//           {/* Contact Info */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.6 }}
//             className="lg:col-span-2 space-y-6"
//           >
//             <div>
//               <h3 className="text-xl font-semibold text-slate-800 mb-2">Let's Talk</h3>
//               <p className="text-slate-500 leading-relaxed">
//                 I'm always open to discussing data science opportunities, collaborations,
//                 or just having a conversation about analytics and ML.
//               </p>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
//                   <Mail className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Email</p>
//                   <a href="mailto:mustafa.dev9948@gmail.com" className="text-sm text-slate-700 hover:text-primary-600 transition-colors">
//                     mustafa.dev9948@gmail.com
//                   </a>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
//                   <Phone className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Phone</p>
//                   <p className="text-sm text-slate-700">+91-1234567890</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
//                   <MapPin className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Location</p>
//                   <p className="text-sm text-slate-700">Hyderabad, Telangana, India</p>
//                 </div>
//               </div>
//             </div>

//             {/* Social Links */}
//             <div className="flex gap-3 pt-2">
//               {socialLinks.map((social) => (
//                 <a
//                   key={social.id}
//                   href={social.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={social.label}
//                   className="w-11 h-11 flex items-center justify-center rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300"
//                 >
//                   <social.icon className="w-5 h-5" />
//                 </a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="lg:col-span-3"
//           >
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="grid sm:grid-cols-2 gap-4">
//                 <div>
//                   <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
//                   <input
//                     type="text"
//                     id="name"
//                     required
//                     value={formData.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
//                     placeholder="Your name"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
//                   <input
//                     type="email"
//                     id="email"
//                     required
//                     value={formData.email}
//                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                     className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
//                     placeholder="your.email@example.com"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
//                 <input
//                   type="text"
//                   id="subject"
//                   required
//                   value={formData.subject}
//                   onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
//                   className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
//                   placeholder="What's this about?"
//                 />
//               </div>
//               <div>
//                 <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
//                 <textarea
//                   id="message"
//                   required
//                   rows={5}
//                   value={formData.message}
//                   onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                   className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors resize-none"
//                   placeholder="Your message..."
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium text-sm hover:bg-primary-700 transition-colors shadow-md shadow-primary-600/20"
//               >
//                 {submitted ? 'Message Sent!' : 'Send Message'}
//                 <Send className="w-4 h-4" />
//               </button>
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;













import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Send, MapPin, Phone } from 'lucide-react';
import emailjs from '@emailjs/browser';

import { socialLinks } from '../data/constants';
import SectionHeading from '../components/SectionHeading';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's connect and discuss opportunities"
        />

        <div
          ref={ref}
          className="mt-12 lg:mt-16 grid lg:grid-cols-5 gap-12"
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                Let's Talk
              </h3>
              <p className="text-slate-500 leading-relaxed">
                I'm always open to discussing data science opportunities,
                collaborations, or just having a conversation about analytics
                and machine learning.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                    Email
                  </p>
                  <a
                    href="mailto:mustafa.dev9948@gmail.com"
                    className="text-sm text-slate-700 hover:text-primary-600 transition-colors"
                  >
                    mustafa.dev9948@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="text-sm text-slate-700">
                    +91-9948987860
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                    Location
                  </p>
                  <p className="text-sm text-slate-700">
                    Hyderabad, Telangana, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 flex items-center justify-center rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subject: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium text-sm hover:bg-primary-700 transition-colors shadow-md shadow-primary-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading
                  ? 'Sending...'
                  : submitted
                  ? 'Message Sent!'
                  : 'Send Message'}

                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;