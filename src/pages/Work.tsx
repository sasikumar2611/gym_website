import Section from "../components/Section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import chestImg from "../assets/chest_machine.png";
import shoulderImg from "../assets/shoulder_machine.png";
import legImg from "../assets/leg_machine.png";
import absImg from "../assets/abs_machine.png";

const branches = [
  {
    id: 1,
    name: "Downtown - Performance Hub",
    location: "123 Fitness Ave, Downtown",
    machines: [
      { name: "Chest Press", category: "Chest", image: chestImg },
      { name: "Shoulder Press", category: "Shoulder", image: shoulderImg },
      { name: "Leg Extension", category: "Leg", image: legImg },
      { name: "Ab Crunch", category: "Abs", image: absImg },
      { name: "Bicep Curl", category: "Biceps", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800" },
      { name: "Tricep Pushdown", category: "Triceps", image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800" },
      { name: "Lat Pulldown", category: "Back", image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800" },
    ]
  },
  {
    id: 2,
    name: "Westside - Luxury Elite",
    location: "456 Power Blvd, Westside",
    machines: [
      { name: "Chest Fly", category: "Chest", image: chestImg },
      { name: "Military Press", category: "Shoulder", image: shoulderImg },
      { name: "Leg Press", category: "Leg", image: legImg },
      { name: "Plank Station", category: "Abs", image: absImg },
      { name: "Hammer Curl", category: "Biceps", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800" },
      { name: "Dips Station", category: "Triceps", image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800" },
      { name: "Seated Row", category: "Back", image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800" },
    ]
  }
];

const MachineCarousel = ({ machines }: { machines: any[] }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % machines.length);
  const prev = () => setIndex((prev) => (prev - 1 + machines.length) % machines.length);

  return (
    <div className="relative group overflow-hidden rounded-2xl border border-white/10 glass-card">
      <div className="h-[300px] md:h-[500px] w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <img 
              src={machines[index].image} 
              alt={machines[index].name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
              <span className="text-neon font-mono text-sm mb-2 uppercase tracking-widest">{machines[index].category}</span>
              <h4 className="text-3xl font-bold text-white">{machines[index].name}</h4>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-white/10 text-white hover:bg-neon hover:text-black transition-all"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-white/10 text-white hover:bg-neon hover:text-black transition-all"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {machines.map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-neon w-6' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  );
};

const Work = () => {
  return (
    <Section id="work" className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Our <span className="text-neon">Branches</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          We have great machines to help you get the best workout.
        </p>
      </motion.div>

      <div className="space-y-24">
        {branches.map((branch, idx) => (
          <div key={branch.id} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`lg:col-span-1 ${idx % 2 === 0 ? 'md:order-1' : 'md:order-1 lg:order-2'}`}
            >
              <h3 className="text-3xl font-bold mb-4">{branch.name}</h3>
              <p className="text-gray-400 mb-6">{branch.location}</p>
              <ul className="space-y-3">
                {["Open 24/7", "Personal Trainer", "Showers", "Healthy Drinks"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`lg:col-span-2 ${idx % 2 === 0 ? 'md:order-2' : 'md:order-2 lg:order-1'}`}
            >
              <MachineCarousel machines={branch.machines} />
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Work;
