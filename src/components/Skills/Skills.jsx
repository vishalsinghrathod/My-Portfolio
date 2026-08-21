import { useState, useEffect } from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const Skills = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 }
    }
  };

  return (
    <section
      id="skills"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[15vw] font-sans relative"
    >
      {/* Section Title */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={headerVariants}
        className="text-center mb-8 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">Skills</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-400 mt-5 text-lg font-medium max-w-2xl mx-auto">
          Here are the technical skills I've learned and practiced by building projects during my web development journey.
        </p>
      </motion.div>

      {/* Skill Categories */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col md:flex-row gap-6 lg:gap-8 py-10 justify-between relative z-10"
      >
        {SkillsInfo.map((category) => (
          <motion.div
            key={category.title}
            variants={cardVariants}
            className="bg-[#0f0b29]/95 md:bg-[#0f0b29]/70 backdrop-blur-none md:backdrop-blur-md px-6 sm:px-8 py-8 mb-6 w-full md:w-[49%] rounded-3xl border border-white/10 shadow-[0_0_25px_1px_rgba(6,182,212,0.12)] hover:border-cyan-500/30 transition-colors duration-300"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#22d3ee] mb-6 text-center text-glow">
              {category.title}
            </h3>

            <Tilt
              tiltEnable={!isMobile}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              perspective={1200}
              scale={isMobile ? 1 : 1.01}
              transitionSpeed={1000}
              gyroscope={!isMobile}
              className="w-full"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 w-full">
                {category.skills.map((skill) => (
                  <motion.div 
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.06, 
                      borderColor: "#06b6d4",
                      backgroundColor: "rgba(6, 182, 212, 0.12)",
                      boxShadow: "0 0 15px rgba(6, 182, 212, 0.35)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-start gap-2 bg-[#120d2d]/90 border border-gray-700/60 rounded-full py-2.5 px-4 text-center cursor-pointer select-none transition-all duration-300"
                  >
                    <img src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                    />
                    <span className="text-xs sm:text-sm text-gray-200 font-medium truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Tilt>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;