import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PublicLayout } from "@/components/PublicLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Badge } from "@/components/ui/badge";

const posts = [
  { title: "How AI is Revolutionizing Content Creation in 2026", excerpt: "Explore how artificial intelligence is transforming the way creators produce, optimize, and distribute content across platforms.", date: "Feb 28, 2026", category: "AI Trends", readTime: "5 min" },
  { title: "5 Strategies to Boost Your YouTube Thumbnail CTR", excerpt: "Learn proven techniques to design thumbnails that grab attention and drive clicks, backed by data from millions of videos.", date: "Feb 25, 2026", category: "Tips", readTime: "4 min" },
  { title: "The Creator Economy: Revenue Predictions for 2026", excerpt: "Our analysis of emerging revenue streams and platform payouts that will shape creator income this year.", date: "Feb 20, 2026", category: "Industry", readTime: "7 min" },
  { title: "Vireon AI Launch: What's Inside Our Platform", excerpt: "A deep dive into all six AI modules and how they work together to maximize your content performance.", date: "Feb 15, 2026", category: "Product", readTime: "6 min" },
  { title: "Understanding Viral Content: The Science Behind Shares", excerpt: "Why some content goes viral while others don't — and how predictive AI can help you beat the odds.", date: "Feb 10, 2026", category: "Research", readTime: "8 min" },
  { title: "TikTok vs YouTube Shorts: Which Platform Pays More?", excerpt: "A data-driven comparison of short-form video platforms and their monetization potential for creators.", date: "Feb 5, 2026", category: "Platforms", readTime: "5 min" },
];

export default function Blog() {
  return (
    <PublicLayout>
      <section className="container mx-auto px-4 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Vireon <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground">Insights, tips, and trends for content creators.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {posts.map((post, i) => (
            <AnimatedSection key={post.title} delay={i * 0.08}>
              <Card className="h-full hover:shadow-glow-sm transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                    <span className="text-xs text-muted-foreground">{post.readTime} read</span>
                  </div>
                  <CardTitle className="text-lg font-display group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{post.excerpt}</CardDescription>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{post.date}</span>
                    <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
