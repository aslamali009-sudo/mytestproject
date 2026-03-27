import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-serif font-bold tracking-widest text-white">BIAS RETAIL</h3>
            <p className="text-neutral-500 max-w-sm leading-relaxed font-light">
              Curating exceptional retail ecosystems and empowering premier global brands across the region.
            </p>
            <div className="flex flex-col space-y-4 text-neutral-400 mt-6 pt-2 border-t border-white/5 inline-block">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <MapPin size={14} className="text-accent shrink-0" />
                  <span className="text-sm font-light">HO, Al fatan Plaza, Alquoz, Dubai, UAE.</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={14} className="text-accent shrink-0" />
                  <a href="mailto:contact@biasretail.com" className="text-sm font-light hover:text-white transition-colors">contact@biasretail.com</a>
                </div>
              </div>
              <div className="flex space-x-6 pt-2">
                <a href="https://www.instagram.com/thefaceshopuae/" target="_blank" rel="noopener noreferrer" className="hover:text-accent cursor-pointer transition-colors text-xs uppercase tracking-widest font-bold">Instagram</a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-white">Company</h4>
            <nav className="flex flex-col space-y-4">
              {["Home", "Our Brands", "Events", "Careers"].map((link) => (
                <a 
                  key={link} 
                  href={`/${link.toLowerCase().replace(" ", "-")}`} 
                  className="text-neutral-500 hover:text-white transition-all text-sm font-light hover:pl-2"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.2em] text-white">Connect</h4>
            <nav className="flex flex-col space-y-4">
              {["Careers", "Contact Us", "Privacy Policy", "Terms"].map((link) => (
                <a 
                  key={link} 
                  href={`/${link.toLowerCase().replace(" ", "-")}`} 
                  className="text-neutral-500 hover:text-white transition-all text-sm font-light hover:pl-2"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-xs font-light">
            &copy; 2026 Bias Retail LLC. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-neutral-500 text-xs font-light">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
