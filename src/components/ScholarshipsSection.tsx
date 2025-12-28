import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Award, BookOpen, Sparkles } from "lucide-react";

const scholarships = [
  {
    name: "Lady Meherbai D Tata Trust",
    amount: "₹3L - ₹6L",
    type: "Gift Scholarship",
    eligibility: "Indian women graduates",
    focus: "Women & children's issues, mental health",
    icon: Sparkles,
    highlight: true,
  },
  {
    name: "JN Tata Endowment",
    amount: "Up to ₹10L",
    type: "Interest-free Loan",
    eligibility: "Merit-based, Indian students",
    focus: "30% convertible to gift based on performance",
    icon: Award,
    highlight: false,
  },
  {
    name: "Erasmus+ Mobility Grant",
    amount: "€500-700/month",
    type: "Monthly Stipend",
    eligibility: "Programs with EU mobility",
    focus: "Students in dual-university programs",
    icon: BookOpen,
    highlight: false,
  },
  {
    name: "Charpak Scholarship (France)",
    amount: "€700/month + Tuition",
    type: "Full Scholarship",
    eligibility: "For French public universities",
    focus: "Indian students pursuing Master's",
    icon: Award,
    highlight: false,
  },
  {
    name: "DSU Italy Regional Grants",
    amount: "€5K-7K/year",
    type: "Need-based Grant",
    eligibility: "Low income (ISEE based)",
    focus: "Includes free meals + tuition waiver",
    icon: Sparkles,
    highlight: true,
  },
];

const ScholarshipsSection = () => {
  return (
    <section id="scholarships" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="accent" className="mb-4">Financial Aid</Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Scholarships</span> & Funding
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Strategic funding sources to maximize your budget and reduce financial stress
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((scholarship, index) => (
            <motion.div
              key={scholarship.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={scholarship.highlight ? "md:col-span-1" : ""}
            >
              <Card 
                variant={scholarship.highlight ? "interactive" : "glass"} 
                className={`h-full ${scholarship.highlight ? "border-accent/30" : ""}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      scholarship.highlight ? "bg-accent/20" : "bg-primary/20"
                    }`}>
                      <scholarship.icon className={`w-5 h-5 ${
                        scholarship.highlight ? "text-accent" : "text-primary"
                      }`} />
                    </div>
                    <Badge variant={scholarship.highlight ? "success" : "outline"}>
                      {scholarship.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">{scholarship.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <p className="text-xs text-muted-foreground mb-1">Amount</p>
                    <p className={`font-display font-bold text-xl ${
                      scholarship.highlight ? "text-accent" : "text-foreground"
                    }`}>
                      {scholarship.amount}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Eligibility</p>
                      <p className="text-sm text-foreground">{scholarship.eligibility}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Focus</p>
                      <p className="text-sm text-foreground">{scholarship.focus}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScholarshipsSection;
