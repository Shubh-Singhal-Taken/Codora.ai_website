import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface HierarchyConnectorsProps {
  hierarchyData: any;
  isLoaded: boolean;
}

const HierarchyConnectors = ({ hierarchyData, isLoaded }: HierarchyConnectorsProps) => {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Don't render connectors on mobile
  if (windowWidth < 1024) return null;

  // EXACT connection paths with LARGE CANVAS POSITIONING to prevent overlaps
  const connections = [
    // 1️⃣ MENTORS → LEADERSHIP (Downward arrows from mentors to leadership)
    {
      from: { x: 25, y: 5 },   // Preshit Desai
      to: { x: 20, y: 15 },    // Rishabh Tripathi
      color: '#A855F7',
      delay: 0.5
    },
    {
      from: { x: 25, y: 5 },   // Preshit Desai
      to: { x: 50, y: 15 },    // Sanskrati Agarwal
      color: '#A855F7',
      delay: 0.6
    },
    {
      from: { x: 75, y: 5 },   // Anushka Shukla
      to: { x: 50, y: 15 },    // Sanskrati Agarwal
      color: '#A855F7',
      delay: 0.7
    },
    {
      from: { x: 75, y: 5 },   // Anushka Shukla
      to: { x: 80, y: 15 },    // Anoop Kumar
      color: '#A855F7',
      delay: 0.8
    },

    // 2️⃣ LEADERSHIP → TEAMS (Leadership sends arrows to all teams)
    // Leadership → AI Team
    {
      from: { x: 20, y: 15 },  // Rishabh
      to: { x: 20, y: 28 },    // AI Team
      color: '#06B6D4',
      delay: 0.9
    },

    // Leadership → Development Team
    {
      from: { x: 80, y: 15 },  // Anoop (CTO)
      to: { x: 80, y: 28 },    // Development Team
      color: '#06B6D4',
      delay: 1.0
    },

    // Leadership → DevOps (FIXED - FULLY VISIBLE)
    {
      from: { x: 50, y: 15 },  // Sanskrati (CFO)
      to: { x: 25, y: 76 },    // DevOps
      color: '#06B6D4',
      delay: 1.1
    },

    // Leadership → Marketing (FIXED - FULLY VISIBLE)
    {
      from: { x: 50, y: 15 },  // Sanskrati (CFO)
      to: { x: 75, y: 76 },    // Marketing
      color: '#06B6D4',
      delay: 1.2
    },

    // 3️⃣ TEAMS → HEADS → MEMBERS (Exact flow with proper spacing)
    // AI Team → Om Lashkar → Sanskar Khandelwal
    {
      from: { x: 20, y: 28 },  // AI Team
      to: { x: 20, y: 40 },    // Om Lashkar
      color: '#10B981',
      delay: 1.3
    },
    {
      from: { x: 20, y: 40 },  // Om Lashkar
      to: { x: 20, y: 52 },    // Sanskar Khandelwal
      color: '#10B981',
      delay: 1.4
    },

    // Development Team → Frontend → Interns
    {
      from: { x: 80, y: 28 },  // Development Team
      to: { x: 70, y: 40 },    // Frontend
      color: '#10B981',
      delay: 1.5
    },
    {
      from: { x: 70, y: 40 },  // Frontend
      to: { x: 65, y: 52 },    // Abhishek Yadav
      color: '#10B981',
      delay: 1.6
    },
    {
      from: { x: 70, y: 40 },  // Frontend
      to: { x: 75, y: 52 },    // Kishlay Kumar
      color: '#10B981',
      delay: 1.7
    },

    // Development Team → Backend → Krishna Mittal → Akshat Goel
    {
      from: { x: 80, y: 28 },  // Development Team
      to: { x: 90, y: 40 },    // Backend
      color: '#10B981',
      delay: 1.8
    },
    {
      from: { x: 90, y: 40 },  // Backend
      to: { x: 90, y: 52 },    // Krishna Mittal
      color: '#10B981',
      delay: 1.9
    },
    {
      from: { x: 90, y: 52 },  // Krishna Mittal
      to: { x: 90, y: 64 },    // Akshat Goel
      color: '#10B981',
      delay: 2.0
    },

    // DevOps → Parv Agarwal → Pranav Jain (FIXED - FULLY VISIBLE)
    {
      from: { x: 25, y: 76 },  // DevOps
      to: { x: 25, y: 88 },    // Parv Agarwal
      color: '#10B981',
      delay: 2.1
    },
    {
      from: { x: 25, y: 88 },  // Parv Agarwal
      to: { x: 25, y: 100 },   // Pranav Jain
      color: '#10B981',
      delay: 2.2
    },

    // Marketing → Kajal Kukereja & Rudraks Pandey (FIXED - FULLY VISIBLE)
    {
      from: { x: 75, y: 76 },  // Marketing
      to: { x: 75, y: 88 },    // Kajal Kukereja
      color: '#10B981',
      delay: 2.3
    },
    {
      from: { x: 75, y: 88 },  // Marketing Head
      to: { x: 75, y: 100 },   // Rudraks Pandey
      color: '#10B981',
      delay: 2.4
    }
  ];

  return (
    <svg 
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 100 110"
      preserveAspectRatio="xMidYMid meet"
      style={{ overflow: 'hidden', maxWidth: '100%', maxHeight: '100%' }}
    >
      <defs>
        {/* Gradient definitions for different connection types */}
        <linearGradient id="mentorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="leadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0891B2" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="memberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
        </linearGradient>

        {/* Arrow marker */}
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill="currentColor"
            opacity="0.6"
          />
        </marker>
      </defs>

      {/* Render connection lines */}
      {connections.map((connection, index) => {
        const gradientId = 
          connection.color === '#A855F7' ? 'mentorGradient' :
          connection.color === '#06B6D4' ? 'leadGradient' :
          'memberGradient';

        return (
          <motion.g key={index}>
            {/* Main connection line with EXACT curve routing from image */}
            <motion.path
              d={`M ${connection.from.x} ${connection.from.y} 
                  Q ${connection.from.x} ${connection.from.y + 8}
                  ${connection.to.x} ${connection.to.y - 8}
                  T ${connection.to.x} ${connection.to.y}`}
              stroke={`url(#${gradientId})`}
              strokeWidth="0.4"
              fill="none"
              strokeDasharray="none"
              markerEnd="url(#arrowhead)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isLoaded ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ 
                duration: 1.5, 
                delay: connection.delay,
                ease: "easeInOut"
              }}
              style={{ color: connection.color }}
            />

            {/* Glowing effect line */}
            <motion.path
              d={`M ${connection.from.x} ${connection.from.y} 
                  Q ${connection.from.x} ${connection.from.y + 8}
                  ${connection.to.x} ${connection.to.y - 8}
                  T ${connection.to.x} ${connection.to.y}`}
              stroke={connection.color}
              strokeWidth="0.2"
              fill="none"
              opacity="0.4"
              filter="blur(1px)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isLoaded ? { pathLength: 1, opacity: 0.4 } : {}}
              transition={{ 
                duration: 1.5, 
                delay: connection.delay + 0.3,
                ease: "easeInOut"
              }}
            />

            {/* Connection nodes/dots */}
            <motion.circle
              cx={connection.from.x}
              cy={connection.from.y}
              r="0.2"
              fill={connection.color}
              opacity="0.8"
              initial={{ scale: 0, opacity: 0 }}
              animate={isLoaded ? { scale: 1, opacity: 0.8 } : {}}
              transition={{ 
                duration: 0.4, 
                delay: connection.delay + 0.5,
                type: "spring",
                stiffness: 200
              }}
            />
            
            <motion.circle
              cx={connection.to.x}
              cy={connection.to.y}
              r="0.2"
              fill={connection.color}
              opacity="0.8"
              initial={{ scale: 0, opacity: 0 }}
              animate={isLoaded ? { scale: 1, opacity: 0.8 } : {}}
              transition={{ 
                duration: 0.4, 
                delay: connection.delay + 0.7,
                type: "spring",
                stiffness: 200
              }}
            />
          </motion.g>
        );
      })}

      {/* Central hub nodes for mentors */}
      <motion.circle
        cx="25"
        cy="5"
        r="1.2"
        fill="#A855F7"
        opacity="0.8"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { scale: 1, opacity: 0.8 } : {}}
        transition={{ 
          duration: 0.8, 
          delay: 0.3,
          type: "spring",
          stiffness: 150
        }}
      />

      <motion.circle
        cx="75"
        cy="5"
        r="1.2"
        fill="#A855F7"
        opacity="0.8"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { scale: 1, opacity: 0.8 } : {}}
        transition={{ 
          duration: 0.8, 
          delay: 0.4,
          type: "spring",
          stiffness: 150
        }}
      />

      {/* Animated pulse effect on mentor nodes */}
      <motion.circle
        cx="25"
        cy="5"
        r="2.5"
        fill="none"
        stroke="#A855F7"
        strokeWidth="0.2"
        opacity="0.4"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { 
          scale: [1, 1.8, 1], 
          opacity: [0.4, 0.1, 0.4] 
        } : {}}
        transition={{ 
          duration: 4, 
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.circle
        cx="75"
        cy="5"
        r="2.5"
        fill="none"
        stroke="#A855F7"
        strokeWidth="0.2"
        opacity="0.4"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { 
          scale: [1, 1.8, 1], 
          opacity: [0.4, 0.1, 0.4] 
        } : {}}
        transition={{ 
          duration: 4, 
          delay: 2.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </svg>
  );
};

export default HierarchyConnectors;