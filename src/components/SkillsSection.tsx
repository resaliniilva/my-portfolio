import { motion } from 'framer-motion';

const skills = {
  academic: [
    { name: 'mathematics', level: 90 },
    { name: 'biology', level: 93 },
    { name: 'chemistry', level: 90 },
    { name: 'biografi', level: 89 },
    { name: 'ekonomi', level: 89 },
  ],
  languages: [
    { name: 'Indonesian', level: 95 },
    { name: 'English', level: 90 },
    { name: 'Arabic', level: 70 },
    { name: 'Acehnese', level: 95 },
  ],
  sport: [
    { name: 'taekwondo', level: 95 },
    { name: 'physical conditioning', level: 85 },
    { name: 'poomsae', level: 90 },
    { name: 'kyorugi', level: 80 },
  ],
  organization: [
    { name: 'leadership', level: 85 },
    { name: 'event management', level: 87 },
    { name: 'mentoring', level: 89 },
  ]
};

// 🔹 Progress Bar
function SkillBar({ name, level, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium capitalize">{name}</span>
        <span className="text-sm text-gray-400">{level}%</span>
      </div>

      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
    </motion.div>
  );
}

// 🔹 Card Section
function SkillCard({ title, icon, data, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="p-6 bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-xl transition"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-white/10">
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>

      <div className="space-y-4">
        {data.map((skill, index) => (
          <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

// 🔹 Main Component
export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 font-medium mb-4 block">
            Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Skills & Experience
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          <SkillCard title="Academic" icon="🎓" data={skills.academic} delay={0} />
          <SkillCard title="Sport" icon="🥋" data={skills.sport} delay={0.1} />
          <SkillCard title="Languages" icon="🌐" data={skills.languages} delay={0.2} />
          <SkillCard title="Organization" icon="🤝" data={skills.organization} delay={0.3} />

        </div>
      </div>
    </section>
  );
}