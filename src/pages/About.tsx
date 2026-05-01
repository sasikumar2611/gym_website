import Section from '../components/Section';
import { motion } from 'framer-motion';
import gymOwner from '../assets/gym_owner.png';

const certifications = [
 "Certified Personal Trainer", "Strength Specialist", "Nutrition Expert", "Fitness Master",
];

const About = () => {
  return (
    <Section id="about" className="min-h-screen py-20 flex flex-col justify-center">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Bio Section (Left) */}
          <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full"
          >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Meet the <span className="text-neon">Owner</span>
              </h2>
              
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                      I’m Muthu Kesavan, the founder of Muscle Mould gym. I have over 15 years of experience in fitness. I love helping people get fit and healthy.
                  </p>
                  <p>
                      Strength is the start of a healthy life. We help you build muscle and confidence. Our gym is the best place for your fitness journey.
                  </p>
                  
                  <div className="pt-6">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">Certifications</h3>
                      <div className="flex flex-wrap gap-2">
                          {certifications.map((cert) => (
                              <span 
                                  key={cert}
                                  className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] transition-colors cursor-default"
                              >
                                  {cert}
                              </span>
                          ))}
                      </div>
                  </div>
              </div>
          </motion.div>

          {/* Image Section (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
              <div className="absolute -inset-4 bg-[var(--neon-cyan)]/20 blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-white/10">
                  <img 
                    src={gymOwner} 
                    alt="Alex Rivera - Owner" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" 
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                      <h3 className="text-3xl font-bold text-white">Alex Rivera</h3>
                      <p className="text-[var(--neon-cyan)]">Founder & Head Coach</p>
                  </div>
              </div>
          </motion.div>
      </div>
    </Section>
  );
};

export default About;
