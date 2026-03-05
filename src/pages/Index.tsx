import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, TrendingUp, Search, Image, FileText, BarChart3, ChevronRight, Check, Users, Eye, Flame, Star, Shield, Clock, Globe, Sparkles, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PublicLayout } from "@/components/PublicLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ViralityGauge } from "@/components/ViralityGauge";

const features = [
  { icon: Zap, title: "Viral Score AI", desc: "Predict virality before you publish. Get a data-driven score for any content." },
  { icon: BarChart3, title: "Revenue Simulator", desc: "Forecast your income across platforms with AI-powered revenue models." },
  { icon: Search, title: "Competitor Gap Finder", desc: "Discover untapped topics your competitors are missing." },
  { icon: Image, title: "Thumbnail CTR Predictor", desc: "Upload thumbnails and get predicted click-through rates instantly." },
  { icon: FileText, title: "Script Optimizer", desc: "Analyze scripts for hook strength, retention risk, and emotional impact." },
  { icon: TrendingUp, title: "Topic Explorer", desc: "Find trending topics by niche with competition and seasonal insights." },
];

const plans = [
  { name: "Free", price: "₹0", period: "/forever", desc: "Get started with basic predictions", features: ["3 predictions per day", "Viral Score AI", "Basic analytics", "1 platform"], cta: "Start Free", highlighted: false },
  { name: "Pro", price: "₹2,499", period: "/mo", desc: "Unlock the full power of Vireon AI", features: ["Unlimited predictions", "All AI modules", "Advanced analytics", "All platforms", "Priority support", "Export reports"], cta: "Go Pro", highlighted: true },
  { name: "Agency", price: "₹8,499", period: "/mo", desc: "For teams and agencies at scale", features: ["Everything in Pro", "Multi-channel support", "Team access (5 seats)", "Custom reports", "API access", "Dedicated support"], cta: "Start Agency", highlighted: false },
];

const faqs = [
  { q: "How accurate are the predictions?", a: "Our AI models are trained on millions of data points from top-performing content across platforms. While no prediction is 100% certain, our virality scores have shown strong correlation with actual performance metrics." },
  { q: "Can I use Vireon AI for multiple platforms?", a: "Yes! Pro and Agency plans support YouTube, Instagram, TikTok, LinkedIn, and X. Free plan users can select one platform." },
  { q: "Is there a free trial?", a: "The Free plan gives you 3 predictions per day forever. No credit card required. Upgrade anytime to unlock unlimited access." },
  { q: "How does the Revenue Simulator work?", a: "Our AI analyzes your predicted views, niche category, and audience distribution to generate best-case, average, and worst-case revenue projections including sponsor potential." },
  { q: "Can I cancel my subscription anytime?", a: "Absolutely. You can downgrade or cancel your plan at any time from your dashboard. No lock-in contracts." },
  { q: "What payment methods do you accept?", a: "We accept UPI, credit/debit cards, net banking, and popular wallets through Cashfree payment gateway. All transactions are in Indian Rupees (₹)." },
];

const stats = [
  { value: "10K+", label: "Creators" },
  { value: "1M+", label: "Predictions Made" },
  { value: "87%", label: "Accuracy Rate" },
  { value: "₹20Cr+", label: "Revenue Predicted" },
];

const platforms = [
  { name: "YouTube", color: "bg-red-500" },
  { name: "TikTok", color: "bg-foreground" },
  { name: "Instagram", color: "bg-pink-500" },
  { name: "LinkedIn", color: "bg-blue-600" },
  { name: "X", color: "bg-foreground" },
];

const steps = [
  { num: "01", title: "Paste Your Content", desc: "Enter your title, description, and thumbnail for AI analysis.", icon: FileText },
  { num: "02", title: "AI Analyzes Everything", desc: "Our models evaluate hook strength, engagement potential, and virality factors.", icon: Sparkles },
  { num: "03", title: "Get Your Score", desc: "Receive a detailed virality score with actionable insights and revenue estimates.", icon: TrendingUp },
];

const testimonials = [
  { name: "Priya Sharma", role: "YouTube Creator, 500K subs", quote: "Vireon AI helped me increase my average views by 3x. The virality predictions are scary accurate.", stars: 5 },
  { name: "Rahul Verma", role: "TikTok Creator", quote: "I use the Revenue Simulator before every brand deal. It's saved me from underpricing myself multiple times.", stars: 5 },
  { name: "Ananya Gupta", role: "Content Agency", quote: "The Competitor Gap tool alone is worth the Agency subscription. We've found dozens of untapped content opportunities.", stars: 5 },
  { name: "Vikram Singh", role: "Instagram Influencer, 200K", quote: "Script Optimizer transformed my content. My engagement rate went from 2% to 8% in just two months.", stars: 5 },
];

const whyChoose = [
  { icon: Shield, title: "Enterprise Security", desc: "Your data is encrypted and never shared with third parties." },
  { icon: Clock, title: "Real-time Analysis", desc: "Get predictions in under 10 seconds with our optimized AI pipeline." },
  { icon: Globe, title: "Multi-Platform", desc: "Works across YouTube, TikTok, Instagram, LinkedIn, and X." },
  { icon: IndianRupee, title: "Made for India", desc: "Revenue predictions in ₹ with local market insights and CPM data." },
];

export default function Index() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-background" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="h-3.5 w-3.5" />AI-Powered Content Intelligence
              </motion.div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
                Predict Your Content{" "}<span className="text-gradient">Before You Post.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">AI-powered virality scoring and income forecasting for creators. Know your revenue before you hit upload.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/signup"><Button size="lg" className="gradient-primary shadow-glow text-base px-6 hover:scale-105 transition-transform">Try Prediction Free<ChevronRight className="h-4 w-4 ml-1" /></Button></Link>
                <Link to="/demo"><Button size="lg" variant="outline" className="text-base px-6 hover:scale-105 transition-transform">Watch Demo</Button></Link>
              </div>
              <p className="text-xs text-muted-foreground">No credit card required • 3 free predictions daily</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex justify-center">
              <div className="glass rounded-2xl p-6 md:p-8 shadow-glow animate-float">
                <ViralityGauge score={87} size={200} />
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">48h Projected Views</span><span className="font-semibold">245K</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Est. Revenue</span><span className="font-semibold text-primary">₹1,03,200</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Engagement Rate</span><span className="font-semibold">8.4%</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <AnimatedSection className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} className="text-center" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-3xl md:text-4xl font-display font-bold text-gradient">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Platforms */}
      <AnimatedSection className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">Works With Your Favorite <span className="text-gradient">Platforms</span></h2>
          <p className="text-muted-foreground">Analyze content for every major social platform.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {platforms.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card border border-border hover:shadow-glow-sm hover:border-primary/30 transition-all duration-300 cursor-pointer">
              <div className={`h-8 w-8 rounded-lg ${p.color} flex items-center justify-center text-primary-foreground text-xs font-bold`}>
                {p.name.charAt(0)}
              </div>
              <span className="font-display font-semibold">{p.name}</span>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* How It Works */}
      <AnimatedSection className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How It <span className="text-gradient">Works</span></h2>
            <p className="text-muted-foreground">Three simple steps to predict your content's performance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} whileHover={{ y: -8 }} className="text-center group">
                <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
                  <s.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Features */}
      <AnimatedSection className="container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Everything You Need to <span className="text-gradient">Go Viral</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Six powerful AI modules designed to maximize your content performance across every platform.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="h-full hover:shadow-glow-sm transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
                <CardHeader>
                  <div className="h-11 w-11 rounded-xl gradient-primary flex items-center justify-center mb-2 group-hover:shadow-glow-sm group-hover:scale-110 transition-all duration-300">
                    <f.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg font-display">{f.title}</CardTitle>
                </CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{f.desc}</p></CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Why Choose Us */}
      <AnimatedSection className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Why Choose <span className="text-gradient">Vireon AI</span></h2>
            <p className="text-muted-foreground">Built for creators who take their content seriously.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyChoose.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05 }}>
                <Card className="text-center h-full hover:shadow-glow-sm transition-all duration-300">
                  <CardContent className="pt-6 space-y-3">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Loved by <span className="text-gradient">Creators</span></h2>
            <p className="text-muted-foreground">See what creators are saying about Vireon AI.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}>
                <Card className="h-full hover:shadow-glow-sm transition-all duration-300">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.stars }).map((_, si) => (
                        <Star key={si} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{t.quote}"</p>
                    <div>
                      <p className="font-display font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Pricing */}
      <AnimatedSection className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Simple, Transparent <span className="text-gradient">Pricing</span></h2>
            <p className="text-muted-foreground">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -8 }}>
                <Card className={`relative overflow-hidden h-full ${plan.highlighted ? "border-primary shadow-glow ring-1 ring-primary/20" : ""}`}>
                  {plan.highlighted && <div className="absolute top-0 left-0 right-0 h-1 gradient-primary" />}
                  <CardHeader>
                    <CardTitle className="font-display">{plan.name}</CardTitle>
                    <CardDescription>{plan.desc}</CardDescription>
                    <div className="pt-2"><span className="text-4xl font-display font-bold">{plan.price}</span><span className="text-muted-foreground text-sm">{plan.period}</span></div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5">
                      {plan.features.map((f) => (<li key={f} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{f}</li>))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link to="/signup" className="w-full">
                      <Button className={`w-full hover:scale-105 transition-transform ${plan.highlighted ? "gradient-primary shadow-glow-sm" : ""}`} variant={plan.highlighted ? "default" : "outline"}>{plan.cta}</Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ */}
      <AnimatedSection className="container mx-auto px-4 py-20 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-10">Frequently Asked <span className="text-gradient">Questions</span></h2>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border rounded-lg px-4">
              <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="container mx-auto px-4 py-20">
        <motion.div whileHover={{ scale: 1.01 }} className="gradient-primary rounded-2xl p-10 md:p-16 text-center text-primary-foreground shadow-glow">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ready to Predict Your Success?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">Join thousands of creators who use Vireon AI to maximize their content performance.</p>
          <Link to="/signup"><Button size="lg" variant="secondary" className="text-base px-8 font-semibold hover:scale-105 transition-transform">Get Started Free<ChevronRight className="h-4 w-4 ml-1" /></Button></Link>
        </motion.div>
      </AnimatedSection>
    </PublicLayout>
  );
}
