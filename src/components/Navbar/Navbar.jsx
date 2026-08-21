import { FiMenu } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check scroll and change navbar background
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Work" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  // Dynamic Scroll Tracking using IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    menuItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      menuItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[10vw] ${isScrolled ? "bg-[#050414]/98 md:bg-[#050414]/85 shadow-lg border-b border-white/5 md:backdrop-blur-lg py-3" : "bg-transparent py-5"}`}>
      <div className="text-white flex justify-between items-center">

        {/* Logo */}
        <div 
          onClick={() => handleMenuItemClick("about")}
          className="text-2xl font-bold cursor-pointer select-none tracking-tight group"
        >
          <span className="text-[#06b6d4] transition-transform duration-300 group-hover:scale-110 inline-block">&lt;</span>
          <span className="text-white hover:text-[#06b6d4] transition-colors duration-300">Vishal Raj</span>
          <span className="text-[#06b6d4] transition-transform duration-300 group-hover:scale-110 inline-block">/</span>
          <span className="text-white hover:text-[#06b6d4] transition-colors duration-300">Singh</span>
          <span className="text-[#06b6d4] transition-transform duration-300 group-hover:scale-110 inline-block">&gt;</span>
        </div>

        {/* Desktop Menu */}
        {!isMobile && (
          <ul className="hidden md:flex space-x-6 text-gray-300 text-lg font-medium">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative py-1.5 px-3">
                  <button
                    onClick={() => handleMenuItemClick(item.id)}
                    className={`relative z-10 cursor-pointer transition-colors duration-300 ${isActive ? "text-white" : "hover:text-white"}`}
                  >
                    {item.label}
                  </button>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[#06b6d4]/15 border-b-2 border-[#06b6d4] rounded-md z-0"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {/* Social Media Icons */}
        <div className="hidden md:flex items-center space-x-5">
          <a href="https://github.com/vishalsinghrathod"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#06b6d4] hover:scale-110 transition duration-300"
          ><FaGithub size={22} /></a>

          <a href="https://www.linkedin.com/in/ivishal-singh/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#06b6d4] hover:scale-110 transition duration-300"
          ><FaLinkedin size={22} /></a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {
            isOpen ? (
              <FiX className="text-3xl text-[#06b6d4] cursor-pointer"
                onClick={() => setIsOpen(false)} />
            ) : (
              <FiMenu className="text-3xl text-[#06b6d4] cursor-pointer"
                onClick={() => setIsOpen(true)} />
            )
          }
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-16 left-1/2 transform -translate-x-1/2 w-[90%] bg-[#080720]/98 z-50 rounded-2xl shadow-2xl border border-white/10 overflow-hidden md:hidden"
          >
            <ul className="flex flex-col items-center space-y-5 py-6 text-gray-300 font-medium">
              {menuItems.map((item) => (
                <li
                  key={item.id}
                  className={`w-full text-center py-2 relative`}
                >
                  <button 
                    onClick={() => handleMenuItemClick(item.id)}
                    className={`w-full cursor-pointer hover:text-white transition-colors duration-300 ${activeSection === item.id ? "text-[#06b6d4] font-bold" : ""}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}

              <div className="flex space-x-6 pt-4 border-t border-white/10 w-full justify-center">
                <a
                  href="https://github.com/vishalsinghrathod"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#06b6d4] transition-colors"
                >
                  <FaGithub size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/ivishal-singh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#06b6d4] transition-colors"
                >
                  <FaLinkedin size={22} />
                </a>
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
