import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="relative w-full bg-gradient-to-br from-indigo-950 via-purple-900 to-purple-800 z-20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.webp"
            alt="Fabulous Media"
            className="h-9 w-auto"
          />
        </div>

        {/* NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium text-white/90">
          {[
            "Home",
            "Digital Service Hub",
            "Revenue Marketing & CRO",
            "UX & Interactive",
            "Industries & Caselets",
          ].map((item, i) => (
            <a
              key={i}
              href="#"
              className="
                relative uppercase tracking-wide
                hover:text-white
                after:absolute after:left-0 after:-bottom-2
                after:h-[2px] after:w-0
                after:bg-gradient-to-r after:from-orange-500 after:to-pink-500
                hover:after:w-full
                after:transition-all after:duration-300
              "
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <Button
          size="sm"
          className="
            bg-gradient-to-r from-orange-500 to-pink-500
            text-white font-semibold
            rounded-full px-6
            shadow-md shadow-orange-500/30
            hover:shadow-orange-500/50
          "
        >
          Book a Call
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}