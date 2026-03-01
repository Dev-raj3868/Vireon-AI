import { motion } from "framer-motion";
import { Target, Eye, Lightbulb, Users } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  { icon: Target, title: "Data-Driven", desc: "Every prediction is backed by millions of data points and real performance metrics." },
  { icon: Eye, title: "Transparent", desc: "We show you exactly how our AI reaches its conclusions. No black boxes." },
  { icon: Lightbulb, title: "Creator-First", desc: "Built by creators, for creators. Every feature solves a real problem." },
  { icon: Users, title: "Community", desc: "We grow together. Your feedback shapes our product roadmap." },
];

const team = [
  { name: "Alex Chen", role: "CEO & Co-Founder", bio: "Former YouTube strategist with 10M+ subscribers managed." },
  { name: "Sarah Kim", role: "CTO & Co-Founder", bio: "Ex-Google AI engineer specializing in content recommendation systems." },
  { name: "Marcus Rivera", role: "Head of AI", bio: "PhD in Machine Learning, previously at OpenAI research team." },
  { name: "Priya Patel", role: "Head of Product", bio: "Built creator tools used by 50M+ users at top social platforms." },
];

export default function About() {
  return (
    <PublicLayout>
      <section className="container mx-auto px-4 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Empowering Creators with <span className="text-gradient">Predictive AI</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Vireon AI was born from a simple question: What if creators could know their content's potential before hitting publish? We're building the future of content intelligence.
          </p>
        </motion.div>

        {/* Mission */}
        <AnimatedSection className="glass rounded-2xl p-8 md:p-12 mb-20 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground text-lg italic">
            "To give every content creator the data-driven confidence to publish their best work — and know their income before they upload."
          </p>
        </AnimatedSection>

        {/* Values */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-display font-bold text-center mb-10">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="text-center">
                <CardContent className="pt-6 space-y-3">
                  <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mx-auto">
                    <v.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Team */}
        <AnimatedSection>
          <h2 className="text-3xl font-display font-bold text-center mb-10">Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((t) => (
              <Card key={t.name} className="text-center hover:shadow-glow-sm transition-all">
                <CardContent className="pt-6 space-y-2">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto text-xl font-display font-bold text-muted-foreground">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="font-display font-semibold">{t.name}</h3>
                  <p className="text-sm text-primary font-medium">{t.role}</p>
                  <p className="text-xs text-muted-foreground">{t.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </PublicLayout>
  );
}
