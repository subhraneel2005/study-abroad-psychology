import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Briefcase, Brain, Users } from "lucide-react";

const careers = [
  {
    role: "Clinical Psychologist",
    germanyRange: "€48K - €72K",
    italyRange: "€35K - €50K",
    roi: "High",
    icon: Brain,
  },
  {
    role: "Neuropsychologist",
    germanyRange: "€86K - €92K",
    italyRange: "€40K - €60K",
    roi: "Very High",
    icon: Brain,
  },
  {
    role: "I/O Psychologist",
    germanyRange: "€82K - €95K",
    italyRange: "€45K - €65K",
    roi: "Extreme",
    icon: Users,
  },
];

const CareerSection = () => {
  return (
    <section id="careers" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/4" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="warning" className="mb-4">Career Outlook</Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ROI & <span className="text-gradient">Salary Projections</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Post-graduation earning potential in Europe (2027+)
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {careers.map((career, index) => (
            <motion.div
              key={career.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated" className="h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <career.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground">{career.role}</h3>
                      <Badge 
                        variant={career.roi === "Extreme" ? "accent" : career.roi === "Very High" ? "success" : "warning"}
                        className="mt-1"
                      >
                        {career.roi} ROI
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🇩🇪</span>
                        <span className="text-sm text-muted-foreground">Germany</span>
                      </div>
                      <span className="font-semibold text-foreground">{career.germanyRange}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🇮🇹</span>
                        <span className="text-sm text-muted-foreground">Italy</span>
                      </div>
                      <span className="font-semibold text-foreground">{career.italyRange}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <Card variant="glass" className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-accent" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Post-Study Work Rights
                </h3>
                <p className="text-muted-foreground">
                  Germany offers 18-month job-seeker visa • Italy provides 12-month residency extension • 
                  France leads with 24-month work permit for graduates
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default CareerSection;
