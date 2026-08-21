import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Background = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const blobAnimation1 = isMobile
    ? {}
    : {
        x: [0, 80, -40, 0],
        y: [0, -100, 50, 0],
        scale: [1, 1.2, 0.9, 1],
      };

  const blobAnimation2 = isMobile
    ? {}
    : {
        x: [0, -60, 50, 0],
        y: [0, 80, -100, 0],
        scale: [1, 0.9, 1.1, 1],
      };

  const blobAnimation3 = isMobile
    ? {}
    : {
        x: [0, 40, -50, 0],
        y: [0, 60, -40, 0],
        scale: [1, 1.1, 0.85, 1],
      };

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#030712]">
      {/* Dynamic Grid Pattern - Hidden on mobile to prevent mask repaint lag */}
      <div className="hidden md:block absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-60"></div>

      {/* Floating Blobs - Completely removed on mobile to prevent compositor filter lag */}
      {!isMobile && (
        <>
          {/* Floating Blob 1 - Electric Blue */}
          <motion.div
            animate={blobAnimation1}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ willChange: "transform" }}
            className="absolute top-[10%] left-[10%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18)_0%,transparent_70%)]"
          />

          {/* Floating Blob 2 - Neon Cyan */}
          <motion.div
            animate={blobAnimation2}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ willChange: "transform" }}
            className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(8,145,178,0.15)_0%,transparent_70%)]"
          />

          {/* Floating Blob 3 - Emerald/Teal */}
          <motion.div
            animate={blobAnimation3}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ willChange: "transform" }}
            className="absolute top-[40%] left-[45%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.15)_0%,transparent_70%)]"
          />
        </>
      )}
    </div>
  );
};

export default Background;
