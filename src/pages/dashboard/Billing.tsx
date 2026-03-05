import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Check, Zap, Loader2, IndianRupee } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

const plans = [
  { name: "Free", price: "₹0", period: "/forever", amount: 0, features: ["3 predictions/day", "Viral Score AI", "1 platform"], current: true, key: "free" },
  { name: "Pro", price: "₹2,499", period: "/mo", amount: 2499, features: ["Unlimited predictions", "All AI modules", "All platforms", "Priority support"], current: false, highlighted: true, key: "pro" },
  { name: "Agency", price: "₹8,499", period: "/mo", amount: 8499, features: ["Everything in Pro", "Team access (5 seats)", "API access", "Dedicated support"], current: false, key: "agency" },
];

export default function Billing() {
  const { user } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleUpgrade = async (plan: typeof plans[0]) => {
    if (!user || plan.key === "free") return;
    setLoadingPlan(plan.key);
    try {
      const { data, error } = await supabase.functions.invoke("cashfree-payment", {
        body: {
          action: "create_order",
          plan: plan.key,
          customer_name: user.user_metadata?.full_name || "Customer",
          customer_email: user.email,
          return_url: `${window.location.origin}/dashboard/billing?order_id={order_id}`,
        },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      if (data?.payment_session_id) {
        // Redirect to Cashfree checkout
        const checkoutUrl = `https://sandbox.cashfree.com/pg/view/sessions/${data.payment_session_id}`;
        window.open(checkoutUrl, "_blank");
        toast({ title: "Payment initiated", description: "Complete payment in the new tab." });
      }
    } catch (e: any) {
      toast({ title: "Payment failed", description: e.message, variant: "destructive" });
    } finally {
      setLoadingPlan(null);
    }
  };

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
          <Card key={plan.name} className={`hover:shadow-glow-sm transition-all duration-300 ${plan.highlighted ? "border-primary shadow-glow-sm" : ""}`}>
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
              <Button
                className={`w-full ${plan.highlighted ? "gradient-primary" : ""}`}
                variant={plan.current ? "outline" : plan.highlighted ? "default" : "outline"}
                disabled={plan.current || loadingPlan === plan.key}
                onClick={() => handleUpgrade(plan)}
              >
                {loadingPlan === plan.key ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Processing...</> : plan.current ? "Current Plan" : `Upgrade to ${plan.name}`}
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
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <IndianRupee className="h-4 w-4" />
            Payments powered by Cashfree. Supports UPI, cards, net banking & wallets.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
