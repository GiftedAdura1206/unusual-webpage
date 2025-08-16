import React from 'react';
import { Mic, Music, Radio, Settings, Waves, Volume2 } from 'lucide-react';

const services = [
  {
    icon: Mic,
    title: 'Recording & Production',
    description: 'Professional studio recording with state-of-the-art equipment and acoustically treated spaces.',
    price: 'From $150/hour'
  },
  {
    icon: Music,
    title: 'Mixing & Mastering',
    description: 'Transform your raw recordings into polished, radio-ready tracks with our expert mixing services.',
    price: 'From $300/song'
  },
  {
    icon: Radio,
    title: 'Live Sound Engineering',
    description: 'Complete live sound solutions for concerts, events, and performances of any size.',
    price: 'From $500/event'
  },
  {
    icon: Settings,
    title: 'Audio Post-Production',
    description: 'Professional audio editing, restoration, and enhancement for film, TV, and multimedia projects.',
    price: 'From $100/hour'
  },
  {
    icon: Waves,
    title: 'Sound Design',
    description: 'Custom sound effects, ambient audio, and immersive soundscapes for any creative project.',
    price: 'From $200/project'
  },
  {
    icon: Volume2,
    title: 'Equipment Rental',
    description: 'Professional audio equipment rental with setup and technical support included.',
    price: 'From $75/day'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive audio solutions tailored to your specific needs, from recording to final delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="bg-blue-500 p-3 rounded-lg w-fit mb-6 group-hover:bg-blue-400 transition-colors duration-300">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-400 font-semibold">{service.price}</span>
                  <button className="text-blue-400 hover:text-blue-300 font-medium">Learn More</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;