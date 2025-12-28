import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plane, 
  Shield, 
  Building, 
  Wallet, 
  FileText, 
  GraduationCap 
} from "lucide-react";

const budgetItems = [
  {
    icon: FileText,
    category: "IELTS & Admin",
    amount: "₹50,000",
    description: "Test fees + Uni-Assist/MoveIN fees",
    color: "bg-primary/20 text-primary",
  },
  {
    icon: GraduationCap,
    category: "APS Certificate",
    amount: "₹20,000",
    description: "Mandatory for Germany",
    color: "bg-accent/20 text-accent",
  },
  {
    icon: Plane,
    category: "Airfare & Setup",
    amount: "₹1,50,000",
    description: "Flights + first month deposit",
    color: "bg-primary/20 text-primary",
  },
  {
    icon: Building,
    category: "Blocked Account",
    amount: "₹11,50,000",
    description: "Primary visa requirement",
    color: "bg-accent/20 text-accent",
  },
  {
    icon: Shield,
    category: "Health Insurance",
    amount: "₹1,00,000",
    description: "Public insurance (under 30)",
    color: "bg-primary/20 text-primary",
  },
];

const BudgetSection = () => {
  const total = "₹14,70,000";

  return (
    <section id="budget" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="accent" className="mb-4">Financial Planning</Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Budget <span className="text-gradient">Breakdown</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Strategic allocation for a ₹15L budget (Germany example)
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Budget Items */}
          <div className="lg:col-span-2 space-y-4">
            {budgetItems.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card variant="glass" className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-semibold text-foreground truncate">
                          {item.category}
                        </h3>
                        <span className="font-display font-bold text-lg text-foreground flex-shrink-0">
                          {item.amount}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Total Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="h-full gradient-primary p-1">
              <div className="h-full rounded-lg bg-background/95 p-6 flex flex-col justify-center items-center text-center">
                <Wallet className="w-12 h-12 text-primary mb-4" />
                <p className="text-sm text-muted-foreground mb-2">Total First Year</p>
                <h3 className="font-display text-4xl font-bold text-gradient mb-2">
                  {total}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Fits within ₹15L limit
                </p>
                <div className="mt-6 p-4 rounded-lg bg-secondary/50 w-full">
                  <p className="text-xs text-muted-foreground">
                    💡 Pro tip: Secure a scholarship like Lady Meherbai Tata Trust (₹3-6L) for second-year buffer
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BudgetSection;
