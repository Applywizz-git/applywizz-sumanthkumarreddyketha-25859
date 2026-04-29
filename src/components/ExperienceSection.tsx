import { motion } from "framer-motion";
import { useState } from "react";
import { FiBriefcase, FiChevronDown, FiChevronUp, FiMapPin, FiCalendar, FiTrendingUp } from "react-icons/fi";

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "Fidelity Investments (via Capgemini)",
    location: "Boston, MA",
    period: "Oct 2024 - Present",
    highlights: [
      "Delivered advisor-facing wealth management features using Angular, TypeScript, Node.js, and REST APIs, improving portfolio access speed by 20%",
      "Architected backend services using Java, Spring Boot, and Node.js with Hibernate-based data access and Oracle integration, reducing API response time by 25%",
      "Established Nx monorepo architecture to manage shared frontend and backend modules, improving development velocity by 30%",
      "Implemented advanced state management using NgRx and Angular Signals to handle complex financial workflows, reducing re-renders by 25%",
      "Engineered API-driven integrations using Spring Boot, REST APIs, and GraphQL with Kafka-based event streaming for real-time data processing",
      "Automated CI/CD pipelines using Jenkins, Maven, GitHub Actions, Docker, and Kubernetes, reducing release time by 30%",
    ],
  },
  {
    title: "Senior Full Stack Engineer",
    company: "GE Vernova (via Capgemini)",
    location: "Bengaluru, India",
    period: "Sep 2021 - Mar 2024",
    highlights: [
      "Built scalable full-stack applications using React.js, TypeScript, Java, Spring Boot, and REST APIs for energy and grid monitoring systems",
      "Designed scalable API development and backend system design using microservices architecture with Kafka-based event streaming",
      "Implemented event-driven data flows using RxJS and Redux to handle real-time updates, reducing UI latency by 24%",
      "Integrated AWS and Azure services with Firebase Firestore to support batch and real-time data processing, reducing refresh delays by 18%",
      "Re-architected frontend into micro frontend modules using React.js, reducing release coordination effort by 30%",
      "Enhanced API performance and database interactions for large-scale datasets, reducing load times by 25%",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Wipro (via NTT Data)",
    location: "Bengaluru, India",
    period: "Jan 2021 - Jul 2021",
    highlights: [
      "Delivered financial transaction modules using Node.js, Express, and REST APIs, improving efficiency by 18%",
      "Developed backend services using Java, Spring Boot, and Hibernate integrated with Oracle, reducing API response time by 22%",
      "Implemented robust validation logic using Node.js and Angular, reducing transaction errors by 25%",
      "Strengthened application security by integrating OAuth2, JWT, and RBAC for transaction-level access control",
      "Streamlined backend API performance and query execution for high-volume datasets, reducing processing time by 24%",
      "Automated CI/CD pipelines using Jenkins and Azure DevOps, reducing deployment time by 30%",
    ],
  },
  {
    title: "Software Engineer",
    company: "IndiaNic Infotech Ltd",
    location: "Ahmedabad, India",
    period: "May 2018 - Dec 2020",
    highlights: [
      "Designed client-facing dashboards using Angular and REST APIs, improving user engagement by 20%",
      "Created interactive data visualizations using D3.js and Chart.js, reducing manual reporting effort by 25%",
      "Integrated frontend applications with Node.js APIs and Firebase Firestore, reducing data refresh latency by 20%",
      "Improved usability by implementing responsive UI patterns and WCAG standards, increasing mobile adoption by 18%",
      "Refactored legacy Angular codebases into reusable component-based architecture, reducing technical debt by 30%",
      "Performed unit and functional testing using Jasmine and Karma, improving application stability",
    ],
  },
];

const ExperienceCard = ({ exp, index }: { exp: typeof experiences[0]; index: number }) => {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      className="rounded-[2rem] bg-card border border-border overflow-hidden card-3d-hover shadow-xl relative"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? 15 : -15 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, type: "spring" }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 md:p-8 flex items-center justify-between text-left group"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 md:gap-6">
          <motion.div
            className="w-12 h-12 md:w-16 md:h-16 rounded-2xl gradient-accent flex items-center justify-center shrink-0 shadow-lg card-3d-content"
            whileHover={{ rotateY: 180, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <FiBriefcase className="text-accent-foreground" size={24} />
          </motion.div>
          <div className="text-center sm:text-left">
            <h3 className="text-xl md:text-2xl font-heading font-black text-foreground group-hover:text-accent transition-colors leading-tight">{exp.title}</h3>
            <p className="text-accent font-heading font-bold text-sm md:text-base mt-2 tracking-wide uppercase">{exp.company}</p>
            <div className="flex flex-wrap gap-2 md:gap-4 mt-3 text-muted-foreground text-[10px] md:text-xs font-heading font-bold uppercase tracking-widest justify-center sm:justify-start">
              <span className="flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full"><FiCalendar size={12} className="text-accent" />{exp.period}</span>
              <span className="flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full"><FiMapPin size={12} className="text-accent" />{exp.location}</span>
            </div>
          </div>
        </div>
        <motion.div
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-border flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 shrink-0"
          animate={{ rotate: expanded ? 180 : 0, scale: expanded ? 1.1 : 1 }}
        >
          <FiChevronDown size={20} />
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
        className="overflow-hidden"
      >
        <div className="px-8 pb-10 pt-2 card-3d-content">
          <div className="h-px w-full bg-border mb-8" />
          <ul className="grid md:grid-cols-2 gap-4">
            {exp.highlights.map((h, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-muted-foreground font-body text-base group/item"
                initial={{ opacity: 0, y: 10 }}
                animate={expanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="w-8 h-8 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-accent group-hover/item:text-accent-foreground transition-all">
                  <FiTrendingUp size={16} />
                </div>
                <span className="group-hover/item:text-foreground transition-colors">{h}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[100px] -z-10 rounded-full" />
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-accent text-sm tracking-[0.4em] uppercase font-heading font-black mb-4">Journey</p>
          <h2 className="text-4xl md:text-8xl font-heading font-black text-foreground tracking-tighter">
            Professional Experience
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
