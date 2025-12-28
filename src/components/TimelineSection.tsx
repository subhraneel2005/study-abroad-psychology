import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BookOpen, 
  FileSearch, 
  Send, 
  CheckCircle,
  Briefcase,
  Plane,
  Target,
  PenTool
} from "lucide-react";

const phases = [
  {
    id: 1,
    title: "Preparation & Profiling",
    period: "Dec 2025 – May 2026",
    color: "from-primary to-primary/60",
    icon: Target,
    tasks: [
      "Select internship to fill transcript gaps",
      "Submit Stage 1 Registered Report to JEPS",
      "Register for IELTS (target: 7.0-7.5)",
    ],
  },
  {
    id: 2,
    title: "Execution & Early Apps",
    period: "June 2026 – Oct 2026",
    color: "from-accent to-accent/60",
    icon: PenTool,
    tasks: [
      "Conduct IRB-approved empirical study",
      "Take IELTS (with retake buffer)",
      "Monitor Italy pre-selection portals",
    ],
  },
  {
    id: 3,
    title: "Application Surge",
    period: "Nov 2026 – March 2027",
    color: "from-primary to-accent",
    icon: Send,
    tasks: [
      "Finalize research paper for publication",
      "Apply for APS Certificate (Germany)",
      "Draft SOPs for Tata scholarships",
    ],
  },
  {
    id: 4,
    title: "Administrative Finalization",
    period: "April 2027 – Sept 2027",
    color: "from-accent to-primary",
    icon: CheckCircle,
    tasks: [
      "Submit German apps via Uni-Assist",
      "Open Blocked Account (₹11-12L)",
      "Schedule visa interview upon admission",
    ],
  },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-20 px-4 relative">
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute top-1/3 left-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="warning" className="mb-4">Implementation Roadmap</Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Your <span className="text-gradient">Timeline</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            21-month journey from preparation to enrollment
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`relative flex items-start gap-6 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gradient-to-br gradient-primary flex items-center justify-center -translate-x-1/2 z-10 shadow-glow">
                <phase.icon className="w-4 h-4 text-primary-foreground" />
              </div>

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                <Card variant="elevated" className="overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${phase.color}`} />
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="glass" className="text-xs">{phase.period}</Badge>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                      {phase.title}
                    </h3>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
