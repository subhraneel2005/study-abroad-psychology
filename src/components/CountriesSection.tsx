import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Clock, TrendingUp } from "lucide-react";

interface CountryCardProps {
  country: string;
  flag: string;
  tuition: string;
  livingCost: string;
  totalBudget: string;
  workRights: string;
  index: number;
  specialties: string[];
}

const CountryCard = ({
  country,
  flag,
  tuition,
  livingCost,
  totalBudget,
  workRights,
  index,
  specialties,
}: CountryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      <Card variant="interactive" className="h-full overflow-hidden group">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{flag}</span>
            <div>
              <CardTitle className="text-xl">{country}</CardTitle>
              <Badge variant="success" className="mt-1">{workRights} work visa</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Budget Info */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <span className="text-sm text-muted-foreground">Tuition/Year</span>
              <span className="font-semibold text-foreground">{tuition}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <span className="text-sm text-muted-foreground">Living/Month</span>
              <span className="font-semibold text-foreground">{livingCost}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-accent/10 border border-accent/20">
              <span className="text-sm text-accent font-medium">Total Budget</span>
              <span className="font-bold text-accent">{totalBudget}</span>
            </div>
          </div>

          {/* Specialties */}
          <div className="pt-2">
            <p className="text-xs text-muted-foreground mb-2">Popular Programs</p>
            <div className="flex flex-wrap gap-2">
              {specialties.map((specialty, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>

          {/* Hover indicator */}
          <div className="pt-2 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Learn more</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const countries = [
  {
    country: "Germany",
    flag: "🇩🇪",
    tuition: "₹0 - ₹40K",
    livingCost: "₹85K - ₹1.1L",
    totalBudget: "₹11L - ₹13.5L",
    workRights: "18 months",
    specialties: ["Cognitive Neuro", "Research", "Learning Sciences"],
  },
  {
    country: "Italy",
    flag: "🇮🇹",
    tuition: "₹30K - ₹2.5L",
    livingCost: "₹55K - ₹85K",
    totalBudget: "₹8L - ₹12L",
    workRights: "12 months",
    specialties: ["Clinical", "Social", "Intercultural"],
  },
  {
    country: "Poland",
    flag: "🇵🇱",
    tuition: "₹1.8L - ₹4.5L",
    livingCost: "₹35K - ₹55K",
    totalBudget: "₹7L - ₹11L",
    workRights: "9-12 months",
    specialties: ["Applied", "Clinical", "Counseling"],
  },
  {
    country: "France",
    flag: "🇫🇷",
    tuition: "₹2.5L - ₹3.8L",
    livingCost: "₹75K - ₹1.2L",
    totalBudget: "₹11L - ₹15L",
    workRights: "24 months",
    specialties: ["Cognitive", "Developmental", "Research"],
  },
  {
    country: "Taiwan",
    flag: "🇹🇼",
    tuition: "₹2L - ₹5L",
    livingCost: "₹40K - ₹80K",
    totalBudget: "₹6L - ₹10L",
    workRights: "6-12 months",
    specialties: ["Cross-cultural", "Counseling", "Education"],
  },
];

const CountriesSection = () => {
  return (
    <section id="countries" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="warning" className="mb-4">Top Destinations</Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Compare <span className="text-gradient">Countries</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Budget-friendly destinations for psychology graduates, all within ₹15L total investment
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((country, index) => (
            <CountryCard key={country.country} {...country} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;
