import React from 'react';
import { Award, Clock, Zap, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Unusual Sound</h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              With over 15 years of experience in professional audio engineering, we've built our reputation 
              on delivering exceptional sound quality and innovative solutions for artists, businesses, and 
              creative professionals worldwide.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Our state-of-the-art studio features industry-leading equipment including Neve consoles, 
              Neumann microphones, and custom-built acoustically treated rooms. We combine technical 
              expertise with artistic vision to ensure every project exceeds expectations.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Award-Winning Quality</h3>
                  <p className="text-gray-400">Multiple industry awards for mixing and mastering excellence</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Fast Turnaround</h3>
                  <p className="text-gray-400">Most projects completed within 3-5 business days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl">
              <img
                src="https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional audio studio"
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-slate-800 p-6 rounded-xl border border-slate-700">
              <div className="flex items-center space-x-4">
                <Zap className="h-8 w-8 text-blue-500" />
                <div>
                  <h3 className="text-white font-bold">Latest Technology</h3>
                  <p className="text-gray-400 text-sm">Industry-standard equipment</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 bg-slate-800 p-6 rounded-xl border border-slate-700">
              <div className="flex items-center space-x-4">
                <Shield className="h-8 w-8 text-blue-500" />
                <div>
                  <h3 className="text-white font-bold">Quality Guarantee</h3>
                  <p className="text-gray-400 text-sm">100% satisfaction promise</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;