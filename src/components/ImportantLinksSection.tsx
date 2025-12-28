import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Link2, 
  FileCheck, 
  Wallet,
  Plane,
  GraduationCap,
  ClipboardCheck,
  Globe
} from "lucide-react";

const linkCategories = [
  {
    title: "Germany Applications",
    icon: GraduationCap,
    color: "from-yellow-500 to-red-600",
    links: [
      { name: "APS India (Document Verification)", url: "https://aps-india.de/" },
      { name: "Uni-Assist Portal", url: "https://www.uni-assist.de/" },
      { name: "DAAD Scholarship Database", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/" },
      { name: "Study in Germany Portal", url: "https://www.study-in-germany.de/en/" },
    ],
  },
  {
    title: "Blocked Account Providers",
    icon: Wallet,
    color: "from-blue-500 to-purple-500",
    links: [
      { name: "Expatrio", url: "https://www.expatrio.com/" },
      { name: "Fintiba", url: "https://www.fintiba.com/" },
      { name: "Coracle", url: "https://www.coracle.de/" },
    ],
  },
  {
    title: "France & Italy",
    icon: Globe,
    color: "from-green-500 to-blue-500",
    links: [
      { name: "Campus France India", url: "https://www.inde.campusfrance.org/" },
      { name: "Study in France Portal", url: "https://www.campusfrance.org/en" },
      { name: "Study in Italy Portal", url: "https://studyinitaly.esteri.it/" },
      { name: "Universitaly", url: "https://www.universitaly.it/" },
    ],
  },
  {
    title: "Visa & Embassy",
    icon: Plane,
    color: "from-red-500 to-orange-500",
    links: [
      { name: "VFS Global (Visa Appointments)", url: "https://www.vfsglobal.com/en/individuals/index.html" },
      { name: "German Embassy India", url: "https://india.diplo.de/in-en" },
      { name: "Italian Embassy India", url: "https://ambnewdelhi.esteri.it/en/" },
      { name: "French Embassy India", url: "https://in.ambafrance.org/" },
    ],
  },
  {
    title: "Testing & Exams",
    icon: ClipboardCheck,
    color: "from-purple-500 to-pink-500",
    links: [
      { name: "IELTS Registration (IDP India)", url: "https://www.ieltsidpindia.com/" },
      { name: "IELTS (British Council)", url: "https://www.britishcouncil.in/exam/ielts" },
      { name: "GRE Registration (ETS)", url: "https://www.ets.org/gre" },
      { name: "TOEFL Registration", url: "https://www.ets.org/toefl" },
    ],
  },
  {
    title: "Research & Publishing",
    icon: FileCheck,
    color: "from-accent to-primary",
    links: [
      { name: "ORCID Registration", url: "https://orcid.org/register" },
      { name: "Google Scholar", url: "https://scholar.google.com/" },
      { name: "PsyArXiv Preprints", url: "https://psyarxiv.com/" },
      { name: "APA Journals", url: "https://www.apa.org/pubs/journals" },
    ],
  },
];

const ImportantLinksSection = () => {
  return (
    <section id="links" className="py-20 px-4 relative">
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="accent" className="mb-4">
            <Link2 className="w-3 h-3 mr-1" />
            Quick Access
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Important <span className="text-gradient">Links</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Direct links to official portals, visa services, and application platforms
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {linkCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated" className="h-full">
                <div className={`h-1 bg-gradient-to-r ${category.color}`} />
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-display font-semibold">{category.title}</h3>
                  </div>
                  <div className="space-y-2">
                    {category.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-secondary transition-colors group"
                      >
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                          {link.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                      </a>
                    ))}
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

export default ImportantLinksSection;
