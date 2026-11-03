import { Code2, Zap, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  const { personal } = portfolioData;

  const coreValues = [
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: 'Performance First',
      description: 'Optimized asset delivery, sub-second render speeds, and buttery 60fps animations.',
    },
    {
      icon: <Code2 className="w-5 h-5 text-indigo-400" />,
      title: 'Maintainable Code',
      description: 'Strict TypeScript patterns, modular architecture, and predictable state structures.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Accessibility & Polish',
      description: 'WCAG compliance, keyboard navigability, and responsive layouts for any device.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-rose-400" />,
      title: 'Collaborative Mindset',
      description: 'Transparent communication, proactive problem-solving, and cross-functional teamwork.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-400 text-sm font-semibold tracking-wider uppercase mb-2">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Passionate about building scalable digital solutions
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Outer decorative ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500" />
              
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6 max-w-sm">
                <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-slate-800">
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{personal.name}</h3>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      {personal.location}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-400 font-mono">{personal.title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Always excited to collaborate on open-source, ambitious SaaS products, and high-impact teams.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Core Values */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-white">
              Transforming complex problems into intuitive, resilient web software.
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {personal.bio}
            </p>
            <p className="text-slate-400 leading-relaxed text-sm">
              Whether building an end-to-end full-stack web application, orchestrating API data flow, or designing responsive components from scratch, I combine technical discipline with modern design aesthetics.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 bg-slate-800/80 rounded-lg">
                      {val.icon}
                    </div>
                    <h4 className="text-sm font-semibold text-white">{val.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
