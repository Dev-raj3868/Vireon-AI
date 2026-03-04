import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Check, Zap } from "lucide-react";

const plans = [
  { name: "Free", price: "$0", period: "/forever", features: ["3 predictions/day", "Viral Score AI", "1 platform"], current: true },
  { name: "Pro", price: "$29", period: "/mo", features: ["Unlimited predictions", "All AI modules", "All platforms", "Priority support"], current: false, highlighted: true },
  { name: "Agency", price: "$99", period: "/mo", features: ["Everything in Pro", "Team access (5 seats)", "API access", "Dedicated support"], current: false },
];

export default function Billing() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-bold">Billing</h1>
        <p className="text-muted-foreground mt-1">Manage your subscription and payment methods.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-display">Current Plan</CardTitle>
              <CardDescription>You're currently on the Free plan</CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">Free</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-primary" />
            3 predictions remaining today
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.highlighted ? "border-primary shadow-glow-sm" : ""}>
            {plan.highlighted && <div className="h-1 gradient-primary rounded-t-lg" />}
            <CardHeader>
              <CardTitle className="font-display">{plan.name}</CardTitle>
              <div>
                <span className="text-3xl font-display font-bold">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0" />{f}</li>
                ))}
              </ul>
              <Button className={`w-full ${plan.highlighted ? "gradient-primary" : ""}`} variant={plan.current ? "outline" : plan.highlighted ? "default" : "outline"} disabled={plan.current}>
                {plan.current ? "Current Plan" : `Upgrade to ${plan.name}`}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-display flex items-center gap-2"><CreditCard className="h-5 w-5" />Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No payment method on file. Add one when you upgrade to a paid plan.</p>
          <Button variant="outline" className="mt-4" disabled>Add Payment Method</Button>
        </CardContent>
      </Card>
    </div>
  );
}
