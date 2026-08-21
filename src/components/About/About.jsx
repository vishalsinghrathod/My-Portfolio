import { useState, useEffect } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile.jpg'
import { motion } from 'framer-motion';

const About = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 15, delay: 0.4 }
    }
  };

  return (
    <section
      id='about'
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[10vw] font-sans mt-10 md:mt-24 lg:mt-32 relative overflow-hidden"
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col-reverse md:flex-row justify-between items-center gap-12 relative z-10"
      >
        {/* Left Side */}
        <div className="md:w-1/2 md:text-left mt-8 md:mt-0 flex flex-col justify-center">
          {/* Greeting */}
          <motion.h1 
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-bold text-gray-400 mb-2 leading-tight"
          >
            Hi, I am
          </motion.h1>

          {/* Name */}
          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight text-glow"
          >
            Vishal Raj Singh
          </motion.h2>

          {/* Skills Heading with Typing Effect */}
          <motion.h3 
            variants={itemVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 text-[#22d3ee] drop-shadow-md leading-tight"
          >
            <span className="text-white">I am a </span>
            <Typewriter
              words={[
                'Frontend Developer',
                'React Developer',
                'UI Developer'
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </motion.h3>

          {/* About me paragraph */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-300 mb-8 leading-relaxed text-justify max-w-xl"
          >
            Hi, I'm a Front-End Developer passionate about building responsive, interactive, and user-centric web applications. I specialize in HTML, CSS, JavaScript, TypeScript, React, Next.js, Bootstrap, and Tailwind CSS. I completed a Full Stack Development program from AlmaBetter, where I gained hands-on experience in developing modern web applications.
            <br /><br />
            Through personal and academic projects, including an AI Resume Builder, I have developed strong problem-solving and UI development skills. I enjoy transforming ideas into functional and visually appealing digital products while continuously learning and exploring new technologies in the web development ecosystem.
          </motion.p>

          {/* Resume Button */}
          <motion.div variants={itemVariants}>
            <motion.a
              href='/Resume_public__vishal_.pdf'
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 10px #06b6d4, 0 0 30px #06b6d4' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block text-white py-3.5 px-8 rounded-full mt-4 text-lg font-bold transition-all"
              style={{
                background: 'linear-gradient(90deg, #2563eb, #06b6d4)',
                boxShadow: '0 0 2px #06b6d4, 0 0 20px rgba(6, 182, 212, 0.4)',
              }}
            >
              DOWNLOAD RESUME
            </motion.a>
          </motion.div>
        </div>

        {/* Right Side */}
        <motion.div 
          variants={imageVariants}
          className="md:w-1/2 flex justify-center md:justify-end transform md:-translate-y-6 lg:-translate-y-10"
        >
          <div className="relative group">
            {/* Pulsing Backglow */}
            <div className="absolute inset-0 rounded-full bg-cyan-600/25 blur-2xl group-hover:bg-cyan-500/35 transition duration-500 rounded-full scale-105" />
            
            <Tilt
              className="w-56 h-56 sm:w-72 sm:h-72 md:w-[29rem] md:h-[29rem] border-[6px] border-cyan-700/60 hover:border-cyan-500 rounded-full overflow-hidden relative z-10 transition duration-300"
              tiltEnable={!isMobile}
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={isMobile ? 1 : 1.02}
              transitionSpeed={1200}
              gyroscope={!isMobile}
            >
              <img
                src={profileImage}
                alt="Vishal Raj Singh"
                className="w-full h-full rounded-full object-cover select-none"
              />
            </Tilt>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About;
