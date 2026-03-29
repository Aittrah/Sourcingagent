import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const navItems = ["Home", "Services", "How It Works", "Testimonials", "Contact"];

const ReplicaNavbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 w-10 bg-orange-500 rounded-full shadow-inner" />
          <span className="text-xl font-bold text-blue-900" style={{ fontFamily: "Poppins, sans-serif" }}>
            YiwuSourcingAgent
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s/g, "-")}`} className="text-base font-medium text-blue-700 hover:text-orange-500 transition-colors">
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a href="https://yiwusourcingagent.com" target="_blank" rel="noreferrer">
            <Button variant="accent" className="rounded-full bg-orange-500 border-orange-500 hover:bg-orange-600 text-white" size="default">
              Visit yiwusourcingagent
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default ReplicaNavbar;
