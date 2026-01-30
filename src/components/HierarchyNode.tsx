import { motion } from 'framer-motion';
import { useState } from 'react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  level: number;
  id: string;
  parentId?: string;
  position?: { x: number; y: number };
}

interface HierarchyNodeProps {
  member: TeamMember;
  size: 'root' | 'level1' | 'level2' | 'mobile';
  delay?: number;
}

const HierarchyNode = ({ member, size, delay = 0 }: HierarchyNodeProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Size configurations EXACTLY matching reference image hierarchy levels
  const sizeConfig = {
    root: {
      container: 'w-64 h-64', // Largest - root node (EXACT size from image)
      image: 'w-40 h-40',
      nameSize: 'text-2xl',
      roleSize: 'text-base',
      padding: 'p-8',
      textContainer: 'mt-4'
    },
    level1: {
      container: 'w-48 h-48', // Second level - 4 nodes (EXACT size from image)
      image: 'w-32 h-32',
      nameSize: 'text-lg',
      roleSize: 'text-sm',
      padding: 'p-6',
      textContainer: 'mt-3'
    },
    level2: {
      container: 'w-40 h-40', // Third level - 6 nodes (EXACT size from image)
      image: 'w-24 h-24',
      nameSize: 'text-base',
      roleSize: 'text-xs',
      padding: 'p-4',
      textContainer: 'mt-2'
    },
    mobile: {
      container: 'w-32 h-32', // Mobile compact
      image: 'w-20 h-20',
      nameSize: 'text-sm',
      roleSize: 'text-xs',
      padding: 'p-3',
      textContainer: 'mt-2'
    }
  };

  // Color themes based on hierarchy level (Codora brand colors)
  const colorThemes = {
    0: { // Root level
      gradient: 'from-[#1EADFF] via-[#1388BE] to-[#0F6B8A]',
      border: 'border-[#1EADFF]/60',
      glow: 'shadow-[0_0_40px_rgba(30,173,255,0.5)]',
      hoverGlow: 'hover:shadow-[0_0_60px_rgba(30,173,255,0.7)]'
    },
    1: { // Level 1
      gradient: 'from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]',
      border: 'border-purple-400/50',
      glow: 'shadow-[0_0_30px_rgba(168,85,247,0.4)]',
      hoverGlow: 'hover:shadow-[0_0_45px_rgba(168,85,247,0.6)]'
    },
    2: { // Level 2
      gradient: 'from-[#06B6D4] via-[#0891B2] to-[#0E7490]',
      border: 'border-cyan-400/50',
      glow: 'shadow-[0_0_25px_rgba(6,182,212,0.4)]',
      hoverGlow: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]'
    }
  };

  const config = sizeConfig[size];
  const theme = colorThemes[member.level] || colorThemes[0]; // Fallback to root theme

  return (
    <motion.div
      className="relative group cursor-pointer flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay,
        type: "spring",
        stiffness: 120,
        damping: 15
      }}
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Hexagonal Card Container - EXACT SHAPE FROM IMAGE */}
      <div className={`
        ${config.container} 
        relative 
        ${config.padding}
        bg-gradient-to-br ${theme.gradient}
        border-3 ${theme.border}
        ${theme.glow}
        ${theme.hoverGlow}
        transition-all duration-500 ease-out
        backdrop-blur-sm
        flex items-center justify-center
        group-hover:border-opacity-90
      `}
      style={{
        clipPath: size === 'mobile' 
          ? 'none' 
          : 'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)', // Perfect hexagon from image
        borderRadius: size === 'mobile' ? '20px' : '0'
      }}
      >
        {/* Profile Image - CENTERED IN HEXAGON */}
        <motion.div 
          className={`${config.image} rounded-full overflow-hidden border-3 border-white/40 group-hover:border-white/60 transition-all duration-300`}
          whileHover={{ scale: 1.1 }}
        >
          <img 
            src={member.image} 
            alt={member.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/placeholder.svg';
            }}
          />
        </motion.div>

        {/* Hover Overlay with Social Icons */}
        <motion.div
          className="absolute inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            clipPath: size === 'mobile' 
              ? 'none' 
              : 'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)', // Match hexagon
            borderRadius: size === 'mobile' ? '20px' : '0'
          }}
        >
          <div className="flex gap-3">
            {/* LinkedIn Icon */}
            <motion.div
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </motion.div>

            {/* Email Icon */}
            <motion.div
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Name + Role Text Container - POSITIONED BELOW HEXAGON (EXACT LAYOUT FROM IMAGE) */}
      <div className={`${config.textContainer} text-center max-w-full`}>
        {/* Name */}
        <h3 className={`${config.nameSize} font-bold text-white mb-1 leading-tight`}>
          {member.name}
        </h3>

        {/* Role */}
        <p className={`${config.roleSize} text-white/80 font-medium leading-tight`}>
          {member.role}
        </p>
      </div>

      {/* Floating Enhanced Info for Mobile */}
      {size === 'mobile' && (
        <motion.div
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        >
          <p className="text-sm text-white font-medium whitespace-nowrap">{member.name}</p>
          <p className="text-xs text-white/70">{member.role}</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default HierarchyNode;