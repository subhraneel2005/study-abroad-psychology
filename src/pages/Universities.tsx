import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  GraduationCap, 
  MapPin, 
  Globe,
  BookOpen,
  Brain,
  Users
} from "lucide-react";

const universities = {
  germany: {
    country: "Germany",
    flag: "🇩🇪",
    color: "from-yellow-500 to-red-600",
    programs: [
      {
        name: "LMU Munich",
        program: "M.Sc. Clinical Psychology & Psychotherapy",
        language: "German/English",
        tuition: "€0 (Semester fee ~€150)",
        link: "https://www.lmu.de/en/study/all-degrees-and-programs/",
        specialty: "Clinical & Cognitive Neuroscience",
      },
      {
        name: "FU Berlin",
        program: "M.Sc. Psychology: Clinical Psychology Focus",
        language: "German/English",
        tuition: "€0 (Semester fee ~€310)",
        link: "https://www.fu-berlin.de/en/studium/studienangebot/master/psychologie_klinisch_psychologie_psychotherapie/index.html",
        specialty: "Clinical Psychology & Psychotherapy",
      },
      {
        name: "Heidelberg University",
        program: "M.Sc. Psychology",
        language: "German/English",
        tuition: "€0 (Semester fee ~€170)",
        link: "https://www.psychologie.uni-heidelberg.de/studium/master/",
        specialty: "Clinical & Cognitive Psychology",
      },
      {
        name: "TU Dresden",
        program: "M.Sc. Clinical Psychology & Psychotherapy",
        language: "German",
        tuition: "€0 (Semester fee ~€280)",
        link: "https://tu-dresden.de/mn/psychologie/studium/studienangebot",
        specialty: "Clinical Psychology",
      },
    ],
  },
  italy: {
    country: "Italy",
    flag: "🇮🇹",
    color: "from-green-500 to-red-500",
    programs: [
      {
        name: "University of Padua",
        program: "M.Sc. Cognitive Neuroscience & Clinical Neuropsychology",
        language: "English",
        tuition: "€2,500-3,000/year",
        link: "https://www.unipd.it/en/cognitive-neuroscience-and-clinical-neuropsychology",
        specialty: "Neuropsychology & Cognitive Science",
      },
      {
        name: "Sapienza University Rome",
        program: "Masters in Cognitive Neuroscience",
        language: "English",
        tuition: "€2,500-3,000/year",
        link: "https://corsidilaurea.uniroma1.it/en/corso/2024/31807/home",
        specialty: "Cognitive Neuroscience",
      },
      {
        name: "University of Bologna",
        program: "Clinical Psychology (International Track)",
        language: "English",
        tuition: "€2,500-3,000/year",
        link: "https://corsi.unibo.it/2cycle/ClinicalPsychology",
        specialty: "Clinical Psychology",
      },
      {
        name: "University of Milan",
        program: "M.Sc. Applied Experimental Psychological Sciences",
        language: "English",
        tuition: "€2,500-3,000/year",
        link: "https://www.unimi.it/en/education/master-programme/psychology-healthcare",
        specialty: "Experimental Psychology",
      },
    ],
  },
  poland: {
    country: "Poland",
    flag: "🇵🇱",
    color: "from-white to-red-500",
    programs: [
      {
        name: "SWPS University",
        program: "Clinical Psychology Specialization",
        language: "English",
        tuition: "€3,500-4,000/year",
        link: "https://english.swps.pl/academics/warsaw/ma-programs/psychology/clinical-psychology",
        specialty: "Clinical Psychology",
      },
      {
        name: "University of Warsaw (WISP)",
        program: "Clinical Psychology – Neuropsychology Track",
        language: "English",
        tuition: "€3,000/year",
        link: "https://wisp.uw.edu.pl/students/specializations/neuropsychology/",
        specialty: "Neuropsychology",
      },
    ],
  },
  france: {
    country: "France",
    flag: "🇫🇷",
    color: "from-blue-500 via-white to-red-500",
    programs: [
      {
        name: "Sorbonne University",
        program: "Cog-SUP: Master in Cognitive Science",
        language: "English/French",
        tuition: "€243/year (EU), €3,770 (Non-EU)",
        link: "https://cog-sup.fr/",
        specialty: "Cognitive Science",
      },
      {
        name: "Université Paris Cité",
        program: "Master in Cognitive Neuroscience",
        language: "English",
        tuition: "€243/year (EU), €3,770 (Non-EU)",
        link: "https://odf.u-paris.fr/fr/catalogue-des-diplomes-nationaux.html",
        specialty: "Cognitive Neuroscience",
      },
      {
        name: "ENS Paris (PSL)",
        program: "Cogmaster - Cognitive Sciences",
        language: "English/French",
        tuition: "€243/year (EU), €3,770 (Non-EU)",
        link: "https://www.ens.psl.eu/en",
        specialty: "Cognitive Sciences",
      },
    ],
  },
  taiwan: {
    country: "Taiwan",
    flag: "🇹🇼",
    color: "from-red-500 to-blue-600",
    programs: [
      {
        name: "National Taiwan University (NTU)",
        program: "Master in Brain and Mind Sciences",
        language: "English (75%)",
        tuition: "~$1,500 USD/year",
        link: "https://www.psy.ntu.edu.tw/index.php/en/",
        specialty: "Brain & Mind Sciences",
      },
      {
        name: "National Cheng Kung University (NCKU)",
        program: "Institute of Cognitive Science",
        language: "English/Chinese",
        tuition: "~$1,500 USD/year",
        link: "https://psychology.ncku.edu.tw/en/default.aspx",
        specialty: "Cognitive Science",
      },
      {
        name: "National Tsing Hua University (NTHU)",
        program: "Master's Program in Psychology",
        language: "English/Chinese",
        tuition: "~$1,500 USD/year",
        link: "https://psy.site.nthu.edu.tw/p/412-1135-13432.php?Lang=en",
        specialty: "Psychology Research",
      },
    ],
  },
};

const Universities = () => {
  return (
    <main className="pt-20">
        {/* Hero */}
        <section className="py-16 px-4 relative overflow-hidden">
          <div className="absolute inset-0 gradient-dark" />
          <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Badge variant="accent" className="mb-4">
                <GraduationCap className="w-3 h-3 mr-1" />
                University Directory
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                Psychology <span className="text-gradient">Programs</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Verified master's programs in Clinical Psychology, Cognitive Neuroscience, and Neuropsychology across Europe and Asia
              </p>
            </motion.div>
          </div>
        </section>

        {/* University Listings */}
        {Object.entries(universities).map(([key, country], countryIndex) => (
          <section key={key} className="py-12 px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <span className="text-4xl">{country.flag}</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{country.country}</h2>
                <div className={`h-1 flex-1 bg-gradient-to-r ${country.color} rounded-full opacity-30`} />
              </motion.div>

              <div className="grid md:grid-cols-2 gap-6">
                {country.programs.map((uni, index) => (
                  <motion.div
                    key={uni.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card variant="interactive" className="h-full">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <CardTitle className="text-xl">{uni.name}</CardTitle>
                            <CardDescription className="mt-1">{uni.program}</CardDescription>
                          </div>
                          <Badge variant="glass" className="shrink-0">
                            <Brain className="w-3 h-3 mr-1" />
                            {uni.specialty}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Globe className="w-4 h-4 text-primary" />
                            <span className="text-muted-foreground">Language:</span>
                            <span className="text-foreground">{uni.language}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <BookOpen className="w-4 h-4 text-accent" />
                            <span className="text-muted-foreground">Tuition:</span>
                            <span className="text-foreground">{uni.tuition}</span>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full" asChild>
                          <a href={uni.link} target="_blank" rel="noopener noreferrer">
                            Visit Program
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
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

export default Universities;
