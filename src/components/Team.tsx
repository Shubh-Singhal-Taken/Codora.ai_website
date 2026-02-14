import { motion, useReducedMotion } from "framer-motion";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

const teamData = {
  mentors: [
    {
      name: "Preshit Desai",
      role: "Mentor",
      description: "Strategic advisor with 15+ years in leadership and business growth.",
      image: "/team/preshit.jpg",
    },
    {
      name: "Anushka Shukla",
      role: "Mentor",
      description: "Innovation catalyst focused on AI strategy and product direction.",
      image: "/team/anushka.jpg",
    },
  ],
  leadership: [
    {
      name: "Rishabh Tripathi",
      role: "CEO",
      description: "Leads company strategy and execution across product and partnerships.",
      image: "/team/rishabh.jpg",
    },
    {
      name: "Sanskrati Agarwal",
      role: "CFO",
      description: "Drives financial planning and long-term operational sustainability.",
      image: "/team/sanskrati.jpg",
    },
  ],
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

const MemberImage = ({ member }: { member: TeamMember }) => {
  if (member.image === "/placeholder.svg") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-primary text-5xl font-bold text-primary-foreground/85">
        {initials(member.name)}
      </div>
    );
  }

  return <img src={member.image} alt={member.name} className="h-full w-full object-cover" loading="lazy" />;
};

const MemberCard = ({ member, reduceMotion }: { member: TeamMember; reduceMotion: boolean }) => (
  <motion.article
    whileHover={reduceMotion ? undefined : { y: -5, scale: 1.008 }}
    transition={{ type: "spring", stiffness: 260, damping: 22, mass: 0.7 }}
    className="team-profile-card group relative min-h-[238px] overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/45 shadow-[16px_16px_30px_hsl(226_34%_5%_/_0.5),-6px_-6px_16px_hsl(213_38%_92%_/_0.04)]"
  >
    <div className="team-card-ambient absolute inset-0 opacity-70 [background:radial-gradient(circle_at_12%_20%,hsl(var(--primary)/0.2),transparent_44%),radial-gradient(circle_at_90%_90%,hsl(var(--secondary)/0.18),transparent_40%)]" />
    <div className="team-card-sheen" aria-hidden />
    <div className="relative flex h-full flex-col sm:flex-row">
      <div className="team-card-media relative h-44 shrink-0 overflow-hidden sm:h-auto sm:w-[42%]">
        <MemberImage member={member} />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-background/25" />
      </div>

      <div className="team-info-panel relative z-10 -mt-8 mx-3 mb-3 rounded-[1.25rem] border border-border/80 bg-[linear-gradient(152deg,hsl(223_28%_16%_/_0.95),hsl(225_24%_12%_/_0.95))] p-4 shadow-[10px_10px_24px_hsl(226_34%_5%_/_0.54),inset_1px_1px_0_hsl(0_0%_100%_/_0.05)] backdrop-blur sm:m-4 sm:-ml-10 sm:mt-4 sm:flex-1 sm:p-5">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-secondary/90">
          {member.role === "Mentor" ? "Mentor" : "Leadership"}
        </p>
        <h4 className="mt-1.5 font-display text-[1.7rem] font-bold leading-tight text-foreground">{member.name}</h4>
        <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.description}</p>
        <div className="mt-4 h-px w-full bg-gradient-to-r from-primary/50 via-secondary/30 to-transparent" />
        <div className="mt-3 flex items-center gap-2">
          <span className="team-card-dot inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background/70 text-[10px] font-semibold text-primary">
            {initials(member.name).charAt(0)}
          </span>
          <span className="team-card-dot inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background/70 text-[10px] font-semibold text-secondary">
            {initials(member.name).charAt(1)}
          </span>
        </div>
      </div>
    </div>
  </motion.article>
);

const Team = () => {
  const reduceMotion = useReducedMotion();
  const leadership = [...teamData.mentors, ...teamData.leadership];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary">Team</p>
          <h2 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
            Operators, engineers, and mentors
            <span className="block bg-gradient-hero bg-clip-text text-transparent">focused on delivery quality</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A compact team with hands-on ownership across AI, product engineering, and deployment.
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-foreground">Mentors + leadership</h3>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {leadership.map((member, index) => (
              <motion.div
                key={member.name}
                initial={reduceMotion ? undefined : { opacity: 0, y: 22, scale: 0.985 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.52,
                  ease: "easeOut",
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
              >
                <MemberCard member={member} reduceMotion={Boolean(reduceMotion)} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
