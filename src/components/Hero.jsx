import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero = ({ siteData }) => {
  return (
    <div id="offers" className="relative bg-matte-beige py-12 md:py-20 px-6 overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-right z-10">
          <div className="inline-flex items-center gap-2 bg-banafseg/10 text-banafseg px-4 py-1 rounded-full text-sm mb-6 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>{siteData.hero.badge}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-matte-green mb-6 leading-tight">
            {siteData.hero.titlePrefix} <br /> 
            <span className="text-banafseg">{siteData.hero.titleAccent}</span>
          </h1>
          <p className="text-lg text-matte-green/80 mb-8 max-w-xl">
            {siteData.hero.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#products" className="bg-banafseg text-white px-8 py-3 rounded-xl hover:bg-banafseg-dark transition-all transform hover:scale-105 shadow-lg inline-block text-center">
              {siteData.hero.primaryButton}
            </a>
            <a href="#offers" className="bg-matte-green text-matte-beige px-8 py-3 rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-md inline-block text-center">
              {siteData.hero.secondaryButton}
            </a>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="flex-1 relative">
          <div className="w-full aspect-square max-w-[500px] relative">
            {/* Background decorative shapes */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-banafseg/5 rounded-full blur-3xl" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-matte-green/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-banafseg/10 rounded-full blur-2xl" />
            
            {/* Main Product Image Mockup */}
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border-8 border-white/50 shadow-2xl flex items-center justify-center bg-gradient-to-br from-matte-beige-dark to-white">
              <div className="text-center p-8">
                <div className="w-48 h-48 bg-banafseg/20 rounded-full mb-6 mx-auto flex items-center justify-center">
                  <span className="text-6xl text-banafseg opacity-30">✨</span>
                </div>
                <p className="text-xl font-bold text-matte-green">صورة ترويجية</p>
                <p className="text-sm text-matte-green/60 mt-2">عروض تصل إلى ٥٠٪</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
