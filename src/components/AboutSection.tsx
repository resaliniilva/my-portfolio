import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Code2, Award, Activity, Rocket, ChevronDown } from 'lucide-react';

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const stats = [
    { icon: Activity, value: '90+', label: 'Sport' },
    { icon: Rocket, value: '7+', label: 'Years Experience' },
    { icon: Award, value: '10+', label: 'Awards' },
    { icon: Code2, value: '75+', label: 'Skills' },
  ];

  const accordionData = [
    {
      title: 'Who am I?',
      content:
        'i am a dedicated student at MAN 1 banda aceh and a passionate taekwondo athlete.i strive to balance my academic pursuits with the disciplane and rigor of martial arts..',
    },
    {
      title: 'Experience',
      content:
        'i have actively participated in various district and provincial taekwondo championship,consistently pushing my limits.beyond the medals,these experiences have forged my mental toughness and taught me how to perform under pressure.',
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-2 block">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get to Know Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

          {/* FOTO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="relative">
              <img
                src="/images/profile.jpg"
                alt="Profile"
                className="rounded-2xl shadow-card"
              />
            </div>
          </motion.div>

          {/* TEXT + ACCORDION */}
          <div className="space-y-6">

            <p className="text-muted-foreground leading-relaxed">
              I am a student at MAN 1 Banda Aceh, a highly dedicated learner
              with a competitive spirit. As a taekwondo athlete, I practice
              discipline and hard work both in sports and academics.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    className="p-4 rounded-xl glass text-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Icon className="mx-auto mb-2 text-primary" />
                    <h4 className="font-bold text-lg">{stat.value}</h4>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* ACCORDION */}
            <div className="space-y-3">
              {accordionData.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-xl overflow-hidden glass"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center p-4"
                  >
                    <span className="font-semibold">{item.title}</span>
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    >
                      <ChevronDown />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 text-sm text-muted-foreground"
                      >
                        {item.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}