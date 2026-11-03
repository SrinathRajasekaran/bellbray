import { ArrowUp, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './icons/SocialIcons';

export const Footer = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-12 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left note */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="text-white font-bold text-base mb-1">
            {personal.name}
          </div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> using Vite, React & Tailwind CSS
          </div>
        </div>

        {/* Center / Social */}
        <div className="flex items-center gap-4 text-slate-400">
          {personal.social.github && (
            <a
              href={personal.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {personal.social.linkedin && (
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          )}
          {personal.social.twitter && (
            <a
              href={personal.social.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="hover:text-white transition-colors"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Right / Back to top */}
        <div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
