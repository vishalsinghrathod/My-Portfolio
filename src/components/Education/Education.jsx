import React, { useRef } from "react";
import { education } from "../../constants";
import { motion, useScroll } from "framer-motion";

const Education = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  // Track scroll position relative to the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 80, damping: 15 } 
    }
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 80, damping: 15 } 
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { type: "spring", stiffness: 200, damping: 10, delay: 0.1 } 
    }
  };

  return (
    <section
      id="education"
      className="py-24 pb-24 px-[5vw] md:px-[7vw] lg:px-[16vw] font-sans relative overflow-hidden"
    >
      {/* Section Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl font-bold text-white tracking-wide">EDUCATION</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-400 mt-5 text-lg font-medium max-w-2xl mx-auto">
          My education has been a journey of learning and development. Here are the details of my academic background.
        </p>
      </motion.div>

      {/* Main Container */}
      <div ref={containerRef} className="relative flex flex-col space-y-16 max-w-5xl mx-auto relative z-10">
        {/* Track Line (static grey path) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2"></div>
        
        {/* Dynamic Timeline Fill Line */}
        {!isMobile && (
          <motion.div 
            style={{ scaleY: scrollYProgress }}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 origin-top -translate-x-1/2"
          />
        )}

        {/* Education Entries */}
        {education.map((edu, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={edu.id}
              className="relative flex flex-col lg:flex-row items-center lg:items-start w-full justify-between"
            >
              {/* Image Timeline Icon */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={iconVariants}
                className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-20 items-center justify-center bg-[#050414] rounded-full p-1"
              >
                <img
                  src={edu.img}
                  alt="timeline icon"
                  className="w-11 h-11 rounded-full border-2 border-cyan-500 object-cover shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                />
              </motion.div>

              {/* Content Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={isLeft ? cardVariantsLeft : cardVariantsRight}
                whileHover={{ scale: 1.02 }}
                className={`
                  w-full 
                  sm:w-[90%]
                  md:w-[80%]
                  lg:w-[46%]
                  p-6 sm:p-7
                  rounded-3xl border border-white/10 bg-[#0f0b29]/95 md:bg-[#0f0b29]/80 md:backdrop-blur-md 
                  shadow-[0_0_20px_rgba(6,182,212,0.12)]
                  hover:border-cyan-500/40 transition-colors duration-300
                  ${isLeft ? "lg:mr-auto" : "lg:ml-auto"}
                `}
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {edu.degree}
                  </h3>
                  <h4 className="text-sm md:text-base text-cyan-300 font-medium">
                    {edu.collage}
                  </h4>
                  <p className="text-xs text-gray-500 mt-2 font-semibold tracking-wide uppercase">{edu.date}</p>
                </div>

                <p className="mt-4 text-[#22d3ee] font-semibold text-sm">
                  Grade: {edu.grade}
                </p>
                <p className="mt-3 text-gray-300 text-sm md:text-base leading-relaxed text-justify">
                  {edu.desc}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;