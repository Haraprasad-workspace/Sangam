import React from "react";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface/80 px-4 py-4 pb-20 text-center text-sm text-muted backdrop-blur-sm md:pb-4">
      <p>
        Sangam - a space to share thoughts and connect.
        <span className="mx-1.5 hidden sm:inline" aria-hidden="true">
          &middot;
        </span>
        <span className="block sm:inline">Designed by </span>
        <a
          href="https://www.linkedin.com/in/haraprasad-mahapatra-549a1a280/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-text underline decoration-primary underline-offset-4 hover:text-primary"
        >
          Haraprasad Mahapatra
          <Linkedin className="h-4 w-4" aria-label="LinkedIn profile" />
        </a>
      </p>
    </footer>
  );
};

export default Footer;
