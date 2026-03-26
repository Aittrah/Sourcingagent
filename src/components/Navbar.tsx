import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navItems = [
  {
    label: "Our Services",
    children: [
      { label: "Sourcing & Purchasing", to: "/sourcing-purchasing" },
      { label: "Dropshipping Service", to: "/dropshipping" },
      { label: "Photos & Designs", to: "/photos-designs" },
      { label: "Extra Services", to: "/extra-service" },
    ],
  },
  {
    label: "Solutions",
    children: [
      { label: "Private Label", to: "/private-label" },
      { label: "Product Development", to: "/product-development" },
      { label: "Shipping & Logistics", to: "/shipping-logistics" },
      { label: "Amazon FBA", to: "/amazon-fba" },
      { label: "Quality Control", to: "/quality-control" },
      { label: "Payment Terms", to: "/payment-terms" },
    ],
  },
  { label: "Products", to: "/products" },
  {
    label: "About",
    children: [
      { label: "About Us", to: "/about-us" },
      { label: "About Founder", to: "/about-founder" },
      { label: "Payment Information", to: "/payment-info" },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Our Blog", to: "/blog" },
      { label: "Import Tutorial", to: "/import-tutorial" },
      { label: "Sourcing Guide", to: "/sourcing-guide" },
      { label: "Free Guides", to: "/free-guides" },
    ],
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="YSA Logo" className="h-10 w-10" />
          <span className="font-display font-bold text-lg text-foreground">
            Yiwu<span className="text-orange">Sourcing</span>Agent
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-orange transition-colors rounded-md">
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-0 w-56 bg-card rounded-lg shadow-elevated border border-border py-2 animate-fade-in-up">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-orange transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to!}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-orange transition-colors rounded-md"
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/submit-ticket">
            <Button variant="accent" size="default" className="rounded-full">
              Get a Free Quote
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border max-h-[80vh] overflow-y-auto">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground"
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === item.label && (
                  <div className="bg-muted">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="block px-8 py-2.5 text-sm text-muted-foreground hover:text-orange"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to!}
                className="block px-4 py-3 text-sm font-medium text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <div className="p-4">
            <Link to="/submit-ticket" onClick={() => setMobileOpen(false)}>
              <Button variant="accent" className="w-full rounded-full">
                Get a Free Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
