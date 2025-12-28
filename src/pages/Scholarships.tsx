import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Award, 
  DollarSign, 
  Calendar,
  MapPin,
  CheckCircle,
  Users,
  Star
} from "lucide-react";

const scholarships = [
  {
    category: "German Scholarships",
    items: [
      {
        name: "DAAD Scholarships",
        amount: "€934/month + allowances",
        deadline: "October-November (for next year)",
        eligibility: "International Master's students",
        link: "https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/",
        applyLink: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/",
        coverage: ["Monthly stipend", "Health insurance", "Travel costs"],
        note: "Use DAAD Scholarship Database to find specific programs",
      },
      {
        name: "Deutschlandstipendium",
        amount: "€300/month",
        deadline: "Varies by university",
        eligibility: "Enrolled students at German universities",
        link: "https://www.deutschlandstipendium.de/de/english-1700.html",
        applyLink: "https://www.deutschlandstipendium.de/de/english-1700.html",
        coverage: ["Monthly stipend"],
        note: "Apply through your university after enrollment",
      },
      {
        name: "Heinrich Böll Foundation Scholarship",
        amount: "€934/month + allowances",
        deadline: "March & September",
        eligibility: "Students with social/political engagement",
        link: "https://www.boell.de/en/scholarships",
        applyLink: "https://www.boell.de/en/scholarships",
        coverage: ["Full stipend", "Health insurance", "Family allowance"],
        note: "Affiliated with Green Party; values-based selection",
      },
    ],
  },
  {
    category: "European Scholarships",
    items: [
      {
        name: "Erasmus Mundus Joint Masters",
        amount: "€1,400/month + tuition waiver",
        deadline: "January-February (for Sep start)",
        eligibility: "International students for EU consortium programs",
        link: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
        applyLink: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
        coverage: ["Full tuition", "Monthly stipend", "Travel", "Insurance"],
        note: "Apply directly to specific program consortiums",
      },
      {
        name: "Charpak Scholarship (France)",
        amount: "€700/month + fee waiver",
        deadline: "March (Annual)",
        eligibility: "Indian students for Master's in France",
        link: "https://www.inde.campusfrance.org/charpak-scholarships",
        applyLink: "https://www.inde.campusfrance.org/charpak-scholarships",
        coverage: ["Monthly allowance", "Social security", "Visa fee"],
        note: "Administered by Campus France India",
      },
      {
        name: "DSU Italy Regional Grants",
        amount: "€2,000-5,000/year + housing/meals",
        deadline: "August-September (varies by region)",
        eligibility: "Students at Italian universities (need-based)",
        link: "https://www.dsu.toscana.it/-/foreign-students",
        applyLink: "https://laziodisco.it/servizi/scholarships/?lang=en",
        coverage: ["Tuition waiver", "Accommodation", "Meal vouchers"],
        note: "Apply to your region: DSU Toscana, DiSCo Lazio, ER.GO",
      },
    ],
  },
];

const Scholarships = () => {
  return (
    <main className="pt-20">
        {/* Hero */}
        <section className="py-16 px-4 relative overflow-hidden">
          <div className="absolute inset-0 gradient-dark" />
          <div className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Badge variant="warning" className="mb-4">
                <Award className="w-3 h-3 mr-1" />
                Funding Opportunities
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                Scholarships & <span className="text-gradient">Grants</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Verified scholarships for students pursuing psychology abroad with direct application links
              </p>
            </motion.div>
          </div>
        </section>

        {/* Scholarship Listings */}
        {scholarships.map((category, catIndex) => (
          <section key={category.category} className="py-12 px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <Star className="w-6 h-6 text-accent" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{category.category}</h2>
                <div className="h-1 flex-1 bg-gradient-to-r from-accent to-primary rounded-full opacity-30" />
              </motion.div>

              <div className="grid gap-6">
                {category.items.map((scholarship, index) => (
                  <motion.div
                    key={scholarship.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card variant="elevated" className="overflow-hidden">
                      <div className="h-1 bg-gradient-to-r from-primary to-accent" />
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <CardTitle className="text-xl mb-2">{scholarship.name}</CardTitle>
                            <CardDescription>{scholarship.eligibility}</CardDescription>
                          </div>
                          <Badge variant="success" className="shrink-0 text-base px-4 py-2">
                            <DollarSign className="w-4 h-4 mr-1" />
                            {scholarship.amount}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span className="text-muted-foreground">Deadline:</span>
                            <span className="text-foreground font-medium">{scholarship.deadline}</span>
                          </div>
                          <div className="col-span-2">
                            <div className="flex items-start gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-accent mt-0.5" />
                              <div className="flex flex-wrap gap-1">
                                {scholarship.coverage.map((item) => (
                                  <Badge key={item} variant="secondary" className="text-xs">
                                    {item}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {scholarship.note && (
                          <p className="text-sm text-muted-foreground mb-4 bg-secondary/50 p-3 rounded-lg">
                            💡 {scholarship.note}
                          </p>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button variant="hero" className="flex-1" asChild>
                            <a href={scholarship.applyLink} target="_blank" rel="noopener noreferrer">
                              Apply Now
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                          <Button variant="outline" asChild>
                            <a href={scholarship.link} target="_blank" rel="noopener noreferrer">
                              Learn More
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
  );
};

export default Scholarships;
