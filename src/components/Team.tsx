
import { useState } from "react";

const teamData = {
  mentors: [
    {
      name: "Preshit Desai",
      role: "Mentor",
      description: "Strategic advisor with 15+ years in tech leadership and business development.",
      image: "/team/preshit.jpg",
    },
    {
      name: "Anushka Shukla", 
      role: "Mentor",
      description: "Innovation catalyst specializing in AI strategy and product development.",
      image: "/team/anushka.jpg",
    },
  ],
  leadership: [
    {
      name: "Rishabh Tripathi",
      role: "CEO",
      description: "Visionary leader driving AI innovation and strategic growth initiatives.",
      image: "/team/rishabh.jpg",
    },
    {
      name: "Sanskrati Agarwal",
      role: "CFO", 
      description: "Financial strategist ensuring sustainable growth and operational excellence.",
      image: "/team/sanskrati.jpg",
    },
    {
      name: "Anoop Kumar",
      role: "CTO",
      description: "Technology architect leading cutting-edge AI development and infrastructure.",
      image: "/placeholder.svg",
    },
  ],
  teams: {
    ai: [
      {
        name: "Om Lashkar",
        role: "AI Head",
        description: "Leading AI research and development with expertise in machine learning.",
        image: "/team/om.jpg",
      },
      {
        name: "Sanskar Khandelwal",
        role: "Intern",
        description: "Passionate AI researcher contributing to innovative solutions.",
        image: "/placeholder.svg",
      },
    ],
    frontend: [
      {
        name: "Kishlay Kumar",
        role: "Frontend Developer",
        description: "Creating intuitive user experiences with modern web technologies.",
        image: "/placeholder.svg",
      },
      {
        name: "Abhishek Yadav", 
        role: "Frontend Developer",
        description: "Crafting responsive interfaces with attention to detail and performance.",
        image: "/placeholder.svg",
      },
      {
        name: "Ayush Shukla",
        role: "Frontend Developer", 
        description: "Building dynamic web applications with cutting-edge frameworks.",
        image: "/placeholder.svg",
      },
    ],
    backend: [
      {
        name: "Krishna Mittal",
        role: "Backend Head",
        description: "Architecting scalable systems and leading backend development initiatives.",
        image: "/placeholder.svg",
      },
      {
        name: "Akshat Goel",
        role: "Backend Developer",
        description: "Building robust APIs and database solutions for enterprise applications.",
        image: "/placeholder.svg",
      },
    ],
    devops: [
      {
        name: "Parv Agarwal",
        role: "Head",
        description: "Leading infrastructure automation and deployment optimization strategies.",
        image: "/placeholder.svg",
      },
      {
        name: "Pranav Jain",
        role: "DevOps Engineer",
        description: "Ensuring seamless CI/CD pipelines and cloud infrastructure management.",
        image: "/placeholder.svg",
      },
    ],
    marketing: [
      {
        name: "Kajal Kukereja",
        role: "Head",
        description: "Driving brand growth and strategic marketing initiatives across channels.",
        image: "/placeholder.svg",
      },
      {
        name: "Rudraks Pandey",
        role: "Marketing Specialist",
        description: "Creating compelling campaigns and managing digital marketing strategies.",
        image: "/placeholder.svg",
      },
    ],
  },
};

const PremiumTeamCard = ({ member, index, variant = "default" }: { member: any; index: number; variant?: "mentor" | "leadership" | "default" }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`team-card-container ${variant === "mentor" ? "team-card-mentor" : variant === "leadership" ? "team-card-leadership" : ""}`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`team-card-inner ${isFlipped ? 'team-card-flipped' : ''}`}>
        {/* Front Side - Full Image Card */}
        <div 
          className="team-card-face team-card-front team-card-full-image"
          style={{
            backgroundImage: `url(${member.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Dark gradient overlay for text readability */}
          <div className="team-card-image-overlay"></div>
          
          {/* Name positioned at bottom */}
          <div className="team-card-name-overlay">
            {member.name}
          </div>
        </div>

        {/* Back Side - Information */}
        <div className="team-card-face team-card-back">
          <div className="team-card-back-content">
            <div className="team-card-back-name">
              {member.name}
            </div>
            <div className="team-card-role">
              {member.role}
            </div>
            <div className="team-card-description">
              {member.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GridSection = ({ title, children, variant = "default" }: { title: string; children: React.ReactNode; variant?: "mentor" | "leadership" | "team" | "default" }) => {
  return (
    <div className={`grid-section grid-section-${variant}`}>
      <div className="grid-section-header">
        <h3 className="grid-section-title">{title}</h3>
        <div className={`grid-section-divider grid-divider-${variant}`}></div>
      </div>
      <div className="grid-section-content">
        {children}
      </div>
    </div>
  );
};

const Team = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#0E1627] via-[#1a2332] to-[#0E1627]">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Meet the <span className="bg-gradient-primary bg-clip-text text-transparent">Team</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Passionate minds behind Codora AI's innovation.
        </p>
      </div>

      {/* GRID 1 — MENTORS (TOP SECTION) */}
      <GridSection title="Mentors" variant="mentor">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 justify-items-center max-w-4xl mx-auto">
          {teamData.mentors.map((member, idx) => (
            <PremiumTeamCard key={`mentor-${idx}`} member={member} index={idx} variant="mentor" />
          ))}
        </div>
      </GridSection>

      {/* GRID 2 — LEADERSHIP (SECOND SECTION) */}
      <GridSection title="Leadership" variant="leadership">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center max-w-5xl mx-auto">
          {teamData.leadership.map((member, idx) => (
            <PremiumTeamCard key={`leadership-${idx}`} member={member} index={idx} variant="leadership" />
          ))}
        </div>
      </GridSection>

      {/* GRID 3 — TEAMS (THIRD SECTION) */}
      <GridSection title="Teams" variant="team">
        <div className="space-y-16">
          
          {/* AI Team Sub-Grid */}
          <div className="team-sub-grid">
            <div className="team-sub-header">
              <h4 className="team-sub-title">AI Team</h4>
              <div className="team-sub-divider"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-3xl mx-auto">
              {teamData.teams.ai.map((member, idx) => (
                <PremiumTeamCard key={`ai-${idx}`} member={member} index={idx} />
              ))}
            </div>
          </div>

          {/* Development Team Sub-Grid */}
          <div className="team-sub-grid">
            <div className="team-sub-header">
              <h4 className="team-sub-title">Development Team</h4>
              <div className="team-sub-divider"></div>
            </div>
            
            {/* Frontend Sub-section */}
            <div className="mb-12">
              <div className="team-subsub-header">
                <h5 className="team-subsub-title">Frontend</h5>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center max-w-4xl mx-auto">
                {teamData.teams.frontend.map((member, idx) => (
                  <PremiumTeamCard key={`frontend-${idx}`} member={member} index={idx} />
                ))}
              </div>
            </div>

            {/* Backend Sub-section */}
            <div>
              <div className="team-subsub-header">
                <h5 className="team-subsub-title">Backend</h5>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-3xl mx-auto">
                {teamData.teams.backend.map((member, idx) => (
                  <PremiumTeamCard key={`backend-${idx}`} member={member} index={idx} />
                ))}
              </div>
            </div>
          </div>

          {/* DevOps Team Sub-Grid */}
          <div className="team-sub-grid">
            <div className="team-sub-header">
              <h4 className="team-sub-title">DevOps</h4>
              <div className="team-sub-divider"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-3xl mx-auto">
              {teamData.teams.devops.map((member, idx) => (
                <PremiumTeamCard key={`devops-${idx}`} member={member} index={idx} />
              ))}
            </div>
          </div>

          {/* Marketing Team Sub-Grid */}
          <div className="team-sub-grid">
            <div className="team-sub-header">
              <h4 className="team-sub-title">Marketing</h4>
              <div className="team-sub-divider"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center max-w-3xl mx-auto">
              {teamData.teams.marketing.map((member, idx) => (
                <PremiumTeamCard key={`marketing-${idx}`} member={member} index={idx} />
              ))}
            </div>
          </div>

        </div>
      </GridSection>
    </section>
  );
};

export default Team;
