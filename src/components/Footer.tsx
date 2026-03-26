import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="YSA" className="h-10 w-10 brightness-200" />
              <span className="font-display font-bold text-lg">
                Yiwu<span className="text-orange">Sourcing</span>Agent
              </span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Your trusted partner for sourcing products from China. We bridge your business to China's best manufacturers.
            </p>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange" />
                info@yiwusourcingagent.com
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange" />
                +86 159 0000 0000
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange" />
                Yiwu, Zhejiang, China
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-orange">Our Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[
                { label: "Sourcing & Purchasing", to: "/sourcing-purchasing" },
                { label: "Dropshipping", to: "/dropshipping" },
                { label: "Photos & Designs", to: "/photos-designs" },
                { label: "Extra Services", to: "/extra-service" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-orange">Solutions</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[
                { label: "Private Label", to: "/private-label" },
                { label: "Amazon FBA", to: "/amazon-fba" },
                { label: "Quality Control", to: "/quality-control" },
                { label: "Shipping & Logistics", to: "/shipping-logistics" },
                { label: "Product Development", to: "/product-development" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-orange">Resources</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[
                { label: "Blog", to: "/blog" },
                { label: "Import Tutorial", to: "/import-tutorial" },
                { label: "Sourcing Guide", to: "/sourcing-guide" },
                { label: "Free Guides", to: "/free-guides" },
                { label: "About Us", to: "/about-us" },
                { label: "Privacy Policy", to: "/privacy" },
                { label: "Terms of Service", to: "/terms" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} YiwuSourcingAgent. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
