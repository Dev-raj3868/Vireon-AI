import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { PublicLayout } from "@/components/PublicLayout";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/forever",
    desc: "Perfect for getting started",
    features: { "Predictions per day": "3", "Viral Score AI": true, "Revenue Simulator": false, "Topic Explorer": false, "Competitor Gap Finder": false, "Thumbnail AI": false, "Script Optimizer": false, "Platforms": "1", "Analytics": "Basic", "Support": "Community", "Export Reports": false, "API Access": false, "Team Seats": "1" },
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹2,499",
    period: "/mo",
    desc: "For serious content creators",
    features: { "Predictions per day": "Unlimited", "Viral Score AI": true, "Revenue Simulator": true, "Topic Explorer": true, "Competitor Gap Finder": true, "Thumbnail AI": true, "Script Optimizer": true, "Platforms": "All", "Analytics": "Advanced", "Support": "Priority", "Export Reports": true, "API Access": false, "Team Seats": "1" },
    highlighted: true,
  },
  {
    name: "Agency",
    price: "₹8,499",
    period: "/mo",
    desc: "For teams and agencies",
    features: { "Predictions per day": "Unlimited", "Viral Score AI": true, "Revenue Simulator": true, "Topic Explorer": true, "Competitor Gap Finder": true, "Thumbnail AI": true, "Script Optimizer": true, "Platforms": "All", "Analytics": "Custom", "Support": "Dedicated", "Export Reports": true, "API Access": true, "Team Seats": "5" },
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <PublicLayout>
      <section className="container mx-auto px-4 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Simple <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-lg text-muted-foreground">No hidden fees. Cancel anytime. All prices in ₹ (INR).</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} whileHover={{ y: -8 }}>
              <Card className={`h-full hover:shadow-glow-sm transition-all duration-300 ${plan.highlighted ? "border-primary shadow-glow ring-1 ring-primary/20" : ""}`}>
                {plan.highlighted && <div className="h-1 gradient-primary" />}
                <CardHeader>
                  <CardTitle className="font-display">{plan.name}</CardTitle>
                  <CardDescription>{plan.desc}</CardDescription>
                  <div className="pt-2">
                    <span className="text-4xl font-display font-bold">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(plan.features).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{key}</span>
                      {typeof val === "boolean" ? (
                        val ? <Check className="h-4 w-4 text-primary" /> : <X className="h-4 w-4 text-muted-foreground/40" />
                      ) : (
                        <span className="font-medium">{val}</span>
                      )}
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Link to="/signup" className="w-full">
                    <Button className={`w-full hover:scale-105 transition-transform ${plan.highlighted ? "gradient-primary shadow-glow-sm" : ""}`} variant={plan.highlighted ? "default" : "outline"}>
                      Get {plan.name}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
