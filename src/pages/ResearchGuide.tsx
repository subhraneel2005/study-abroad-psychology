import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  FileText, 
  BookOpen, 
  Lightbulb,
  PenTool,
  Search,
  Send,
  CheckCircle,
  Award,
  Users,
  Globe
} from "lucide-react";

const publishingSteps = [
  {
    step: 1,
    title: "Develop Your Research Idea",
    icon: Lightbulb,
    description: "Start with a clear, focused research question that fills a gap in existing literature.",
    tips: [
      "Read extensively in your area of interest",
      "Identify gaps in current research",
      "Discuss ideas with professors and peers",
      "Ensure your question is testable",
    ],
  },
  {
    step: 2,
    title: "Design & Conduct Your Study",
    icon: PenTool,
    description: "Plan your methodology carefully and get necessary approvals before collecting data.",
    tips: [
      "Get IRB/Ethics approval for human subjects research",
      "Use validated measurement tools",
      "Pre-register your study on OSF for transparency",
      "Document everything meticulously",
    ],
  },
  {
    step: 3,
    title: "Write Your Manuscript",
    icon: FileText,
    description: "Follow APA format and structure: Abstract, Introduction, Methods, Results, Discussion.",
    tips: [
      "Write clearly and concisely",
      "Follow target journal's author guidelines",
      "Use proper citations (APA 7th Edition)",
      "Have colleagues review before submission",
    ],
  },
  {
    step: 4,
    title: "Choose Your Journal",
    icon: Search,
    description: "Select a journal that matches your topic, methodology, and target audience.",
    tips: [
      "Use journal finder tools (Elsevier, Springer)",
      "Check journal impact factor and acceptance rate",
      "Consider open access vs. subscription journals",
      "Review recently published articles in the journal",
    ],
  },
  {
    step: 5,
    title: "Submit & Respond to Reviews",
    icon: Send,
    description: "Submit through the journal's portal and respond constructively to reviewer feedback.",
    tips: [
      "Write a compelling cover letter",
      "Be patient - review takes 2-6 months",
      "Respond to each reviewer point systematically",
      "Don't be discouraged by rejection - try another journal",
    ],
  },
];

const journalResources = [
  {
    category: "APA Psychology Journals",
    items: [
      { name: "APA Journals Overview", link: "https://www.apa.org/pubs/journals", description: "Browse all APA psychology journals" },
      { name: "APA Publishing Tips", link: "https://www.apa.org/pubs/journals/resources/publishing-tips", description: "Official guide to publishing in APA journals" },
      { name: "APA New Author Guide", link: "https://www.apa.org/pubs/authors/new-author-guide.pdf", description: "PDF guide for first-time authors" },
      { name: "APA Style (7th Edition)", link: "https://apastyle.apa.org/", description: "Official APA formatting guidelines" },
    ],
  },
  {
    category: "Open Access Journals",
    items: [
      { name: "PLOS ONE", link: "https://journals.plos.org/plosone/", description: "Multidisciplinary open access journal" },
      { name: "Frontiers in Psychology", link: "https://www.frontiersin.org/journals/psychology", description: "Leading open access psychology journal" },
      { name: "PeerJ", link: "https://peerj.com/", description: "Open access peer-reviewed journals" },
      { name: "PLOS ONE Submission Guide", link: "https://journals.plos.org/plosone/s/submission-guidelines", description: "How to submit to PLOS ONE" },
    ],
  },
  {
    category: "Student-Focused Journals",
    items: [
      { name: "Psi Chi Journal", link: "https://www.psichi.org/page/journal_main", description: "Journal for undergraduate research" },
      { name: "CUR Journal List", link: "https://www.cur.org/resources/students/undergraduate_journals/", description: "Council on Undergraduate Research journals" },
      { name: "JEPS (EFPSA)", link: "https://jeps.efpsa.org/", description: "Journal of European Psychology Students" },
    ],
  },
  {
    category: "Journal Finder Tools",
    items: [
      { name: "Elsevier JournalFinder", link: "https://journalfinder.elsevier.com/", description: "Match your paper to Elsevier journals" },
      { name: "Springer Journal Suggester", link: "https://journalsuggester.springer.com/", description: "Find Springer Nature journals" },
      { name: "JANE (Biosemantics)", link: "https://jane.biosemantics.org/", description: "Journal/Author Name Estimator" },
      { name: "Sherpa Romeo", link: "https://v2.sherpa.ac.uk/romeo/", description: "Check journal open access policies" },
    ],
  },
];

const academicProfiles = [
  {
    name: "ORCID",
    description: "Unique researcher identifier that links all your work",
    link: "https://orcid.org/register",
    importance: "Essential for publishing and grant applications",
  },
  {
    name: "Google Scholar Profile",
    description: "Track citations and increase visibility",
    link: "https://scholar.google.com/intl/us/scholar/citations.html#setup",
    importance: "Most widely used for citation metrics",
  },
  {
    name: "ResearchGate",
    description: "Academic social network for sharing research",
    link: "https://www.researchgate.net/",
    importance: "Connect with other researchers in your field",
  },
  {
    name: "Academia.edu",
    description: "Platform for sharing academic papers",
    link: "https://www.academia.edu/",
    importance: "Increase paper visibility and downloads",
  },
];

const preprints = [
  {
    name: "PsyArXiv",
    description: "Psychology preprint server (recommended for psychology)",
    link: "https://psyarxiv.com/",
  },
  {
    name: "OSF Preprints",
    description: "Open Science Framework preprints",
    link: "https://osf.io/preprints/",
  },
  {
    name: "Open Science Framework (OSF)",
    description: "Pre-register studies and share materials",
    link: "https://osf.io/",
  },
  {
    name: "OSF Pre-registration",
    description: "Register your study before data collection",
    link: "https://osf.io/prereg/",
  },
];

const ResearchGuide = () => {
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
                <FileText className="w-3 h-3 mr-1" />
                Research Publishing
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                Publish Your <span className="text-gradient">Research</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                A comprehensive guide to publishing your first psychology research paper with verified resources and journal links
              </p>
            </motion.div>
          </div>
        </section>

        {/* Publishing Steps */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">
                Step-by-Step Publishing Guide
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Follow these steps to go from research idea to published paper
              </p>
            </motion.div>

            <div className="space-y-6">
              {publishingSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card variant="elevated">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                          <step.icon className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="glass">Step {step.step}</Badge>
                            <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                          </div>
                          <p className="text-muted-foreground mb-4">{step.description}</p>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {step.tips.map((tip, tipIndex) => (
                              <div key={tipIndex} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                                <span>{tip}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Profiles */}
        <section className="py-12 px-4 relative">
          <div className="absolute inset-0 gradient-dark" />
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="warning" className="mb-4">
                <Users className="w-3 h-3 mr-1" />
                Academic Identity
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">
                Build Your Academic Profile
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Essential platforms to establish your researcher identity
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {academicProfiles.map((profile, index) => (
                <motion.div
                  key={profile.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card variant="interactive" className="h-full">
                    <CardContent className="p-5">
                      <h3 className="font-display font-semibold mb-2">{profile.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{profile.description}</p>
                      <Badge variant="secondary" className="text-xs mb-4">{profile.importance}</Badge>
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <a href={profile.link} target="_blank" rel="noopener noreferrer">
                          Create Profile
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Preprints & Open Science */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="success" className="mb-4">
                <Globe className="w-3 h-3 mr-1" />
                Open Science
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">
                Preprints & Open Science
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Share your work early and practice transparent research
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {preprints.map((resource, index) => (
                <motion.div
                  key={resource.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card variant="glass" className="h-full">
                    <CardContent className="p-5">
                      <h3 className="font-display font-semibold mb-2">{resource.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <a href={resource.link} target="_blank" rel="noopener noreferrer">
                          Visit
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Journal Resources */}
        {journalResources.map((category, catIndex) => (
          <section key={category.category} className={`py-12 px-4 ${catIndex % 2 === 1 ? 'bg-secondary/20' : ''}`}>
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <BookOpen className="w-6 h-6 text-primary" />
                <h2 className="font-display text-xl sm:text-2xl font-bold">{category.category}</h2>
                <div className="h-1 flex-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-30" />
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.items.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="block"
                  >
                    <Card variant="interactive" className="h-full hover:border-primary/50">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-medium text-sm">{item.name}</h3>
                          <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0" />
                        </div>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </motion.a>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
  );
};

export default ResearchGuide;
