import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Youtube, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThreeScene from './ThreeScene';

const socialLinks = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/resaliniilva',
    label: 'Instagram',
  },
  {
    icon: Github,
    href: '#',
    label: 'Github',
  },
  {
    icon: Linkedin,
    href: '#',
    label: 'LinkedIn',
  },
  {
    icon: Youtube,
    href: '#',
    label: 'YouTube',
  },
];

export default function HeroSection() {
  const scrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* BACKGROUND 3D */}
      <ThreeScene />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">

          {/* FOTO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <img
                src="/foto.jpg"
                alt="resa"
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-primary shadow-glow"
              />

              {/* GLOW */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl -z-10"></div>
            </div>
          </motion.div>

          {/* TEKS */}
          <div className="text-center lg:text-left">

            <motion.span
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              👋 CIAO BENVENUTO
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-4xl md:text-6xl font-bold mb-6"
            >
              Resalini Ilva
              <br />
              <span className="text-gradient">
                &amp; a student at MAN 1 Banda Aceh
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg text-muted-foreground mb-8 max-w-xl"
            >
              Saya seorang pelajar yang tertarik pada dunia teknologi, desain, dan pembuatan website modern.
            </motion.p>

            {/* BUTTON */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button
                size="lg"
                className="rounded-full px-8 shadow-glow"
                onClick={() => scrollTo('#projects')}
              >
                View Projects
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8"
                onClick={() => scrollTo('#contact')}
              >
                Contact Me!
              </Button>
            </motion.div>

            {/* SOCIAL */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:shadow-glow transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5 text-foreground" />
                  </motion.a>
                );
              })}
            </motion.div>

          </div>
        </div>
      </div>

      {/* SCROLL DOWN */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ArrowDown className="w-6 h-6 text-primary" />
      </motion.div>
    </section>
  );
}