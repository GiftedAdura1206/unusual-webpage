import React from 'react';
import { Play, ExternalLink, Calendar } from 'lucide-react';

const projects = [
  {
    title: 'Electronic Album - "Neon Dreams"',
    client: 'Synthwave Artist',
    type: 'Mixing & Mastering',
    date: '2024',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Full album mixing and mastering for an electronic music artist, achieving chart success.'
  },
  {
    title: 'Live Concert Recording',
    client: 'Local Symphony Orchestra',
    type: 'Live Recording',
    date: '2024',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Multi-track recording of a live orchestral performance with pristine audio quality.'
  },
  {
    title: 'Podcast Series Production',
    client: 'Tech Startup',
    type: 'Post-Production',
    date: '2024',
    image: 'https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Complete audio post-production for a 12-episode tech podcast series.'
  },
  {
    title: 'Film Score Recording',
    client: 'Independent Film Studio',
    type: 'Recording & Mixing',
    date: '2023',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Recording and mixing orchestral score for an award-winning independent film.'
  },
  {
    title: 'Rock Band Album',
    client: 'Rising Rock Band',
    type: 'Full Production',
    date: '2023',
    image: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Complete album production from recording to final master for an emerging rock band.'
  },
  {
    title: 'Corporate Audio Branding',
    client: 'Fortune 500 Company',
    type: 'Sound Design',
    date: '2023',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Custom audio logo and brand sound design for corporate communications.'
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Portfolio</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our recent projects and discover how we bring audio visions to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play className="h-12 w-12 text-white" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-blue-400 text-sm mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{project.date}</span>
                  <span>•</span>
                  <span>{project.type}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{project.client}</p>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                  <ExternalLink className="h-4 w-4" />
                  <span>View Project</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;