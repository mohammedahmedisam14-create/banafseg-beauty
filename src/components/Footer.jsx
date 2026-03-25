import React from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = ({ siteData }) => {
  if (!siteData) return null;
  const contact = siteData.contact || {};

  return (
    <footer className="bg-matte-green text-matte-beige pt-20 pb-10 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Section */}
        <div className="flex flex-col gap-6 text-right">
          <h2 className="text-3xl font-bold text-banafseg-light">{siteData.name || 'بنفسج بيوتي'}</h2>
          <p className="text-matte-beige/60 leading-relaxed">
            {siteData.description || ''}
          </p>
          <div className="flex flex-col gap-4 mt-2">
            <a 
              href={contact.whatsappGroup || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-lg group active:scale-95"
            >
              <MessageCircle className="w-5 h-5 animate-pulse" /> انضمي لمجتمعنا على واتساب
            </a>
            <div className="flex gap-4 justify-end">
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-banafseg transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-banafseg transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-banafseg transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6 text-right">
          <h3 className="text-xl font-bold border-r-4 border-banafseg pr-4">روابط سريعة</h3>
          <ul className="flex flex-col gap-4 text-matte-beige/70">
            <li><a href="#" className="hover:text-banafseg-light transition-colors">عن {siteData.name || 'بنفسج بيوتي'}</a></li>
            <li><a href="#products" className="hover:text-banafseg-light transition-colors">منتجاتنا</a></li>
            <li><a href="#offers" className="hover:text-banafseg-light transition-colors">العروض الأسبوعية</a></li>
            <li><a href="#" className="hover:text-banafseg-light transition-colors">سياسة الاسترجاع</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-6 text-right">
          <h3 className="text-xl font-bold border-r-4 border-banafseg pr-4">أهم الأقسام</h3>
          <ul className="flex flex-col gap-4 text-matte-beige/70">
            <li><a href="#" className="hover:text-banafseg-light transition-colors">العناية بالبشرة</a></li>
            <li><a href="#" className="hover:text-banafseg-light transition-colors">المكياج والعطور</a></li>
            <li><a href="#" className="hover:text-banafseg-light transition-colors">العناية بالشعر</a></li>
            <li><a href="#" className="hover:text-banafseg-light transition-colors">الهدايا والمجموعات</a></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="flex flex-col gap-6 text-right">
          <h3 className="text-xl font-bold border-r-4 border-banafseg pr-4">تواصل معنا</h3>
          <ul className="flex flex-col gap-4 text-matte-beige/70">
            <li className="flex items-center gap-3 justify-end">{contact.email || ''} <Mail className="w-5 h-5 text-banafseg-light" /></li>
            <li className="flex items-center gap-3 justify-end">{contact.phone || ''} <Phone className="w-5 h-5 text-banafseg-light" /></li>
            <li className="flex items-center gap-3 justify-end">{contact.address || ''} <MapPin className="w-5 h-5 text-banafseg-light" /></li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="container mx-auto pt-8 border-t border-white/10 text-center text-matte-beige/40 text-sm">
        <p>© ٢٠٢٦ {siteData.name || 'بنفسج بيوتي'}. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
};

export default Footer;
