// import { Heart } from 'lucide-react';
import { socialLinks } from '../data/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Name */}
          <h3 className="text-xl font-bold text-white mb-1">Mohammed Mustafa</h3>
          <p className="text-sm text-slate-500 mb-6">Data Science & Analytics Learner</p>

          {/* Social Links */}
          <div className="flex gap-3 mb-8">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-slate-800 mb-6" />

          {/* Copyright */}
          <p className="text-sm text-slate-500 flex items-center gap-1">
            © {currentYear} Mohammed Mustafa.
            {/* <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> */}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
