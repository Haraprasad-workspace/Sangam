import React from "react";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-surface/90 border-t border-border md:text-xl text-xs text-text font-oswald">

      <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-center md:text-left">
        
        {/* About */}
        <div className=" md:text-xl text-xs">
          <h3 className="text-lg font-bold text-text mb-2">About</h3>
          <p className="text-sm leading-relaxed">
            Sangam is a thought-sharing platform where ideas connect people.
            Share your voice, explore perspectives, and grow together.
          </p>
        </div>

        {/* Contact / Connections */}
        <div className=" md:text-xl text-xs">
          <h3 className="text-lg font-bold text-text mb-2">Connect</h3>
          <p className="text-sm">Email: haraprasadmahapatra223@gmail.com</p>
          <p className="text-sm">Phone: +91 9537362412</p>
          <div className="flex justify-center md:justify-start mt-3">
            <a
              href="https://www.linkedin.com/in/haraprasad-mahapatra-549a1a280/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text underline decoration-primary underline-offset-4 hover:bg-highlight flex items-center gap-1"
            >
              <Linkedin className="w-5 h-5" /> LinkedIn
            </a>
          </div>
        </div>
        
      </div>
      <div className="border-t border-border py-4 text-center md:text-xl text-xs mb-12 md:mb-4 text-muted">
         <p className="text-sm"> Designed & Developed by{" "}</p>
          <a
            href="https://www.linkedin.com/in/haraprasad-mahapatra-549a1a280/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text font-semibold text-sm underline decoration-primary underline-offset-4 hover:bg-highlight"
          >
            Haraprasad Mahapatra
          </a>
        </div>
    </footer>
  );
};

export default Footer;
