import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-20 px-4 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 w-full">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-serif font-light text-slate-900 mb-6">
              GitLanka Hotels
            </h3>
            <p className="text-slate-600 mb-8 max-w-md text-lg leading-relaxed font-light">
              Where Sri Lankan heritage meets contemporary elegance. Creating
              extraordinary moments and lasting memories for over two decades.
            </p>
            <div className="flex space-x-4 w-full">
              <div className="p-2 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer">
                <Facebook className="w-5 h-5 text-slate-600" />
              </div>
              <div className="p-2 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer">
                <Instagram className="w-5 h-5 text-slate-600" />
              </div>
              <div className="p-2 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer">
                <Twitter className="w-5 h-5 text-slate-600" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium text-slate-900 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4 text-slate-600 font-light">
              {[
                "Rooms & Suites",
                "Event Packages",
                "Fine Dining",
                "Spa & Wellness",
                "Gallery",
                "About Us",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-slate-900 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-medium text-slate-900 mb-6">
              Contact Us
            </h4>
            <div className="space-y-4 text-slate-600 font-light">
              <div className="flex items-start gap-3 w-full">
                <MapPin className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <span>123 Heritage Lane, Colombo 07, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3 w-full">
                <Phone className="w-5 h-5 text-slate-400" />
                <span>+94 11 234 5678</span>
              </div>
              <div className="flex items-center gap-3 w-full">
                <Mail className="w-5 h-5 text-slate-400" />
                <span>info@heritagepalace.lk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center w-full">
          <p className="text-slate-500 text-sm mb-4 md:mb-0 font-light">
            © 2024 GitLanka Hotels. All rights reserved.
          </p>
          <div className="flex space-x-8 text-sm text-slate-500 font-light w-full">
            <a href="#" className="hover:text-slate-700 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-700 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-700 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
