import { motion } from "framer-motion";

const AmbientOrbs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gold Orb - Top Left */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]"
        style={{ top: '10%', left: '5%' }}
        animate={{
          x: [0, 50, 0, -30, 0],
          y: [0, -30, 20, 0, 0],
          scale: [1, 1.1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Silver Orb - Top Right */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-silver/8 blur-[100px]"
        style={{ top: '20%', right: '10%' }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Gold Orb - Bottom Right */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full bg-gold-light/8 blur-[140px]"
        style={{ bottom: '5%', right: '15%' }}
        animate={{
          x: [0, -60, 30, 0],
          y: [0, -40, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Silver Orb - Bottom Left */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-silver-light/6 blur-[80px]"
        style={{ bottom: '20%', left: '10%' }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Center accent - subtle */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full bg-primary/5 blur-[150px]"
        style={{ top: '40%', left: '40%', transform: 'translate(-50%, -50%)' }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default AmbientOrbs;