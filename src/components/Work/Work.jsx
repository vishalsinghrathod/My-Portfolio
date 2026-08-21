import { useState } from "react";
import { projects } from "../../constants";
import { motion, AnimatePresence } from "framer-motion";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const categories = ["All", "AI Project", "Frontend"];

  // Filter logic based on category
  const filteredProjects = selectedCategory === "All"
    ? projects
    : selectedCategory === "AI Project"
      ? projects.filter(p => p.id === 1 || p.id === 2)
      : projects.filter(p => p.id === 0 || p.id === 3 || p.id === 4);

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[10vw] font-sans relative"
    >
      {/* Section Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">PROJECTS</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-400 mt-5 text-lg font-medium max-w-2xl mx-auto">
          A collection of projects I created during my web development learning journey to enhance and demonstrate my skills.
        </p>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex justify-center items-center gap-4 mb-12 relative z-10 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 relative cursor-pointer ${
              selectedCategory === category ? "text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <span className="relative z-10">{category}</span>
            {selectedCategory === category && (
              <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout 
        className="flex flex-wrap justify-center gap-8 relative z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.id}
              onClick={() => handleOpenModal(project)}
              className="border border-white/10 bg-[#0f0b29]/95 md:bg-[#0f0b29]/80 backdrop-blur-none md:backdrop-blur-md rounded-2xl shadow-xl overflow-hidden cursor-pointer hover:border-cyan-500/30 transition-all duration-300 flex flex-col group hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] w-full sm:w-[45%] lg:w-[30%] max-w-[360px]"
            >
              <div className="p-4 overflow-hidden relative">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-48 object-cover rounded-xl select-none"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#22d3ee] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 pt-2 line-clamp-3 leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.slice(0, 4).map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#131b3f]/65 text-[11px] font-semibold text-[#22d3ee] rounded-full px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="bg-[#131b3f]/65 text-[11px] font-semibold text-[#22d3ee] rounded-full px-2.5 py-1">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal Container */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 md:bg-black/85 backdrop-blur-none md:backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()} 
              className="w-full max-w-2xl bg-[#09061d] md:bg-[#09061d]/95 backdrop-blur-none md:backdrop-blur-md rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.35)] border border-white/10 overflow-hidden cursor-default"
            >
              <div className="flex justify-end p-4 absolute right-2 top-2 z-10">
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-white text-3xl font-light cursor-pointer transition-colors w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
                >
                  &times;
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="max-h-[85vh] overflow-y-auto px-6 py-8 scrollbar-hide">
                <div className="w-full flex justify-center bg-[#130f30]/40 rounded-2xl p-4 mb-6 border border-white/5">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full max-h-[300px] object-contain rounded-xl select-none"
                  />
                </div>
             
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 text-glow">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-300 mb-6 text-sm md:text-base leading-relaxed text-justify">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#131b3f] text-xs font-semibold text-[#22d3ee] rounded-full px-3 py-1.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-xl text-base font-semibold text-center transition-colors"
                  >
                    View Code
                  </a>

                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white py-3 rounded-xl text-base font-semibold text-center transition-opacity"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;







