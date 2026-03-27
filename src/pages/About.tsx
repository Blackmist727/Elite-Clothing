import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white pt-16 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-gray-900 mb-8 text-center">
          About Nairobi<span className="text-orange-600">.</span>
        </h1>
        
        <div className="prose prose-lg max-w-none text-gray-600">
          <p className="lead text-xl text-gray-900 font-medium mb-8 text-center">
            We are more than just a clothing brand. We are a movement born in the streets of Nairobi, designed for the global citizen.
          </p>
          
          <div className="aspect-video bg-gray-100 mb-12 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&q=80&w=1600" 
              alt="Nairobi Streetwear Team" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-wider text-gray-900 mb-4">Our Mission</h2>
              <p className="mb-4">
                To provide affordable, premium-quality streetwear that empowers individuals to express their unique style. We believe that looking good shouldn't break the bank.
              </p>
              <p>
                Every piece we create is designed with the urban explorer in mind—combining comfort, durability, and cutting-edge aesthetics.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-wider text-gray-900 mb-4">Our Story</h2>
              <p className="mb-4">
                Started in 2023 by a group of local designers, Nairobi Streetwear quickly grew from a small Instagram shop to a recognized brand across East Africa.
              </p>
              <p>
                We source the best materials and work with skilled artisans to ensure every garment meets our high standards before it reaches your wardrobe.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-8 text-center border border-gray-100">
            <h2 className="text-2xl font-black uppercase tracking-wider text-gray-900 mb-4">Join the Movement</h2>
            <p className="mb-6 max-w-2xl mx-auto">
              Follow us on social media to stay updated on our latest drops, behind-the-scenes content, and community events.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="text-orange-600 hover:text-orange-700 font-bold uppercase tracking-wider">Instagram</a>
              <a href="#" className="text-orange-600 hover:text-orange-700 font-bold uppercase tracking-wider">TikTok</a>
              <a href="#" className="text-orange-600 hover:text-orange-700 font-bold uppercase tracking-wider">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
