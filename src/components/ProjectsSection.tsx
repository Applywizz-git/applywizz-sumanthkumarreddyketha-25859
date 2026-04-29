import { motion } from "framer-motion";
import { FiLayers, FiCloud, FiUsers, FiCpu, FiExternalLink, FiZap, FiShield, FiBriefcase } from "react-icons/fi";

const projects = [
  {
    icon: FiBriefcase,
    title: "Wealth Solutions Platform TSI, MAAE, Fee and Financial Planning Advice (FPA)",
    description: "Developed advisor-facing modules using Angular, TypeScript, Java (Spring Boot), and REST APIs to support portfolio access and financial planning workflows used by 500+ advisors in daily client servicing.",
    tags: ["Angular", "TypeScript", "Java", "Spring Boot", "REST APIs", "Nx Monorepo", "WCAG 2.0"],
    highlights: [
      "Engineered efficient data handling using virtual scrolling, lazy loading, and optimized backend APIs to process 50K+ financial records, improving responsiveness across high-usage advisor dashboards.",
      "Established Nx monorepo architecture, reusable Angular components, and WCAG 2.0-compliant UI standards, enabling consistent feature delivery and improving accessibility across enterprise wealth applications."
    ],
    image: "/projects/wealth.png",
  },
  {
    icon: FiZap,
    title: "ConFIRM Contract Financial Inputs Reconciliation Manager",
    description: "Built Angular-based reconciliation interfaces integrated with Java Spring Boot microservices and REST APIs to support financial validation workflows across multiple GE Vernova business units.",
    tags: ["Angular", "Java", "Spring Boot", "REST APIs", "Kafka", "Oracle Database"],
    highlights: [
      "Implemented Kafka-based event streaming between backend services and frontend dashboards, enabling near real-time reconciliation updates and improving reporting timeliness by 22%.",
      "Optimized Oracle database performance using query tuning and connection pooling, reducing load times on high-volume reconciliation screens and improving usability for finance teams."
    ],
    image: "/projects/confirm.png",
  },
  {
    icon: FiShield,
    title: "Government of Gujarat IFMS 2.0 (Integrated Finance Management System)",
    description: "Developed enterprise finance modules using Angular 12, Java, Spring Boot, and REST APIs to support budgeting, expenditure tracking, reconciliation, ePayment, and eRefund workflows across state departments.",
    tags: ["Angular 12", "Java", "Spring Boot", "REST APIs", "OAuth2", "JWT", "RBAC"],
    highlights: [
      "Designed multi-step approval workflows with reactive forms and backend validations, ensuring consistent transaction handling across high-volume financial operations.",
      "Secured application access using OAuth2, JWT, and RBAC while implementing validation across 20+ critical screens, reducing data entry errors by 25% and improving financial data accuracy."
    ],
    image: "/projects/ifms.png",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-card/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-widest uppercase font-body mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-8xl font-heading font-black text-foreground tracking-tighter">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group rounded-[2rem] bg-card border border-border overflow-hidden card-3d-hover shadow-lg"
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  loading="lazy"
                  width={800}
                  height={512}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center shadow-xl card-3d-content">
                  <project.icon className="text-accent-foreground" size={24} />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 card-3d-content">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-heading font-black text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <FiExternalLink className="text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={20} />
                </div>
                <p className="text-muted-foreground font-body text-base mb-6 leading-relaxed">{project.description}</p>

                <ul className="space-y-3 mb-8">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm font-heading font-semibold text-foreground">
                      <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(var(--accent),0.5)]" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 text-xs font-heading font-bold rounded-xl bg-accent/5 text-accent border border-accent/10 hover:bg-accent hover:text-accent-foreground transition-all cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
