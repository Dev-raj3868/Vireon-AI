import { useState } from "react";
import { motion } from "framer-motion";
import { Play, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PublicLayout } from "@/components/PublicLayout";
import { ViralityGauge } from "@/components/ViralityGauge";

export default function Demo() {
  const [title, setTitle] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const runDemo = () => {
    if (!title.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setScore(Math.floor(Math.random() * 40) + 55);
      setLoading(false);
    }, 1500);
  };

  return (
    <PublicLayout>
      <section className="container mx-auto px-4 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Try the <span className="text-gradient">Live Demo</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Enter a content title and see how our AI predicts its viral potential. No signup required.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Quick Prediction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Enter your video/post title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runDemo()}
              />
              <Button onClick={runDemo} disabled={loading || !title.trim()} className="w-full gradient-primary shadow-glow-sm">
                {loading ? "Analyzing..." : "Predict Virality"}
              </Button>
            </CardContent>
          </Card>

          {score !== null && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="glass">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center">
                    <ViralityGauge score={score} size={220} />
                    <div className="grid grid-cols-3 gap-6 mt-6 w-full">
                      {[
                        { label: "48h Views", value: `${Math.floor(score * 2.8)}K` },
                        { label: "Est. Revenue", value: `$${Math.floor(score * 14)}` },
                        { label: "Engagement", value: `${(score / 10).toFixed(1)}%` },
                      ].map((stat) => (
                        <div key={stat.label} className="text-center">
                          <p className="text-2xl font-display font-bold">{stat.value}</p>
                          <p className="text-xs text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              This is a simplified demo. <a href="/signup" className="text-primary hover:underline">Sign up</a> for full AI-powered analysis.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
