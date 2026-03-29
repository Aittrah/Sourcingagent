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
                深圳优尼全球国际贸易有限公司
                <br />
                <span className="text-sm font-semibold text-primary-foreground/80">Shenzhen Uni Global International Trade Co., Ltd.</span>
                <span className="text-orange block mt-1">优尼全球</span>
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
                <a href="https://wa.me/18680393310" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-orange transition-colors">
                  <Phone className="h-4 w-4 text-orange" />
                  <span>WhatsApp: +1 868 039 3310</span>
                </a>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=Office%20103-6%2C%20Building%2010%2C%20No.%20144%2C%20Donghuan%201st%20Road%2C%20Songhe%20Community%2C%20Longhua%20Street%2C%20Longhua%20District%2C%20Shenzhen" target="_blank" rel="noopener noreferrer" className="flex flex-col gap-1 text-sm hover:text-orange transition-colors group">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-orange group-hover:scale-110 transition-transform flex-shrink-0" />
                  <span className="font-medium">地址 / Address</span>
                </div>
                <div className="ml-6 pl-1">
                  深圳市龙华区龙华街道松和社区东环一路144号10栋103-6
                  <br />
                  <span className="text-primary-foreground/80">Office 103-6, Building 10, No. 144, Donghuan 1st Road, Songhe Community, Longhua Street, Longhua District, Shenzhen</span>
                </div>
              </a>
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
          © {new Date().getFullYear()} 深圳优尼全球国际贸易有限公司 (Shenzhen Uni Global International Trade Co., Ltd.). All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
