import { Zap, BarChart3, Search, Image, FileText, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/PublicLayout";
import { AnimatedSection } from "@/components/AnimatedSection";

const modules = [
  {
    icon: Zap,
    title: "Viral Score AI",
    desc: "Get an instant virality prediction for any piece of content before publishing. Our AI analyzes title, description, thumbnail, and metadata to calculate a comprehensive virality score with 48-hour performance projections.",
    features: ["Real-time virality scoring", "48-hour view projections", "Engagement rate estimates", "Risk factor analysis", "Actionable improvement tips"],
  },
  {
    icon: BarChart3,
    title: "Revenue Simulator",
    desc: "Forecast your potential earnings with AI-powered revenue modeling. Input your predicted views, niche, and audience distribution to get best, average, and worst-case revenue scenarios.",
    features: ["Multi-scenario projections", "Niche-specific modeling", "Sponsor potential scoring", "Country-based CPM analysis", "Interactive revenue graphs"],
  },
  {
    icon: Search,
    title: "Competitor Gap Finder",
    desc: "Discover untapped content opportunities by analyzing what your competitors are doing — and what they're missing. Get AI-generated insights on overused topics, gaps, and opportunities.",
    features: ["Competitor content analysis", "Opportunity heatmaps", "Overused topic detection", "Gap identification", "Comparison charts"],
  },
  {
    icon: Image,
    title: "Thumbnail CTR Predictor",
    desc: "Upload any thumbnail and get an AI-predicted click-through rate. Our model analyzes emotion, composition, color contrast, and visual hierarchy to score your thumbnail.",
    features: ["Predicted CTR percentage", "Emotion detection", "Eye-focus analysis", "Color contrast scoring", "Improvement suggestions"],
  },
  {
    icon: FileText,
    title: "Script Optimizer",
    desc: "Paste your full script and receive detailed AI analysis on hook strength, retention risk, emotional impact, and optimal sponsor placement points.",
    features: ["Hook strength scoring", "Retention drop risk", "Emotional impact analysis", "Sponsor placement suggestions", "Optimization recommendations"],
  },
  {
    icon: TrendingUp,
    title: "Topic Explorer",
    desc: "Discover what's trending in your niche with real-time topic analysis. Filter by platform, country, and category to find high-potential content ideas with low competition.",
    features: ["Trending topic discovery", "Rising keyword tracking", "Competition scoring", "Seasonal boost tags", "Platform-specific filtering"],
  },
];

export default function Features() {
  return (
    <PublicLayout>
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Powerful AI <span className="text-gradient">Features</span>
          </motion.h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Six AI-powered modules designed to give creators an unfair advantage.
          </p>
        </div>

        <div className="space-y-20">
          {modules.map((mod, i) => (
            <AnimatedSection key={mod.title} delay={0.1}>
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={`space-y-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm">
                    <mod.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold">{mod.title}</h2>
                  <p className="text-muted-foreground">{mod.desc}</p>
                  <ul className="space-y-2">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="glass rounded-2xl p-8 h-64 flex items-center justify-center">
                    <mod.icon className="h-20 w-20 text-primary/20" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-20 text-center">
          <Link to="/signup">
            <Button size="lg" className="gradient-primary shadow-glow text-base px-8">
              Get Started Free <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </AnimatedSection>
      </section>
    </PublicLayout>
  );
}
