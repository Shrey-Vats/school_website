import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-stone-400 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <h3 className="text-white text-xl font-serif">Oakwood Academy</h3>
            <p className="text-sm leading-relaxed">
              Empowering students to become innovative leaders and compassionate citizens since 1974.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors p-2 -ml-2"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors p-2"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors p-2"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors p-2"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors py-1 block">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Academics</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Admissions</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Campus Life</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">News & Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Lower School</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Middle School</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Upper School</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Athletics</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Arts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-0.5 shrink-0" />
                <span>1234 Education Lane,<br />Cambridge, MA 02138</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 shrink-0" />
                <span>admissions@oakwood.edu</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs gap-4 md:gap-0">
          <p className="text-center md:text-left">&copy; {new Date().getFullYear()} Oakwood Academy. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}