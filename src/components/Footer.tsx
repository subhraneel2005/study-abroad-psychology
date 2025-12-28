import { motion } from "framer-motion";
import { GraduationCap, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">PsychAbroad</p>
              <p className="text-xs text-muted-foreground">2027 Intake Guide</p>
            </div>
          </div>

          {/* Info */}
          <p className="text-sm text-muted-foreground text-center">
            Strategic roadmap for Indian psychology students
          </p>

          {/* Made with love */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span>for aspiring psychologists</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground">
            Data sourced from official university websites and verified resources. 
            Always verify current requirements with institutions directly.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
