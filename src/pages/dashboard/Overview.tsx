import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { BarChart3, Flame, TrendingUp, Eye } from "lucide-react";

const stats = [
  { label: "Predictions Today", value: "0 / 5", icon: Flame, color: "text-orange-500" },
  { label: "Avg. Virality Score", value: "—", icon: TrendingUp, color: "text-primary" },
  { label: "Content Analyzed", value: "0", icon: BarChart3, color: "text-emerald-500" },
  { label: "Total Views Predicted", value: "—", icon: Eye, color: "text-violet-500" },
];

export default function Overview() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Welcome back{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ""}!
        </h1>
        <p className="text-muted-foreground mt-1">Here's your content performance overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold font-display">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-display">Quick Start</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>Use the <strong>Viral Predictor</strong> to analyze your next piece of content, or explore <strong>Topic Explorer</strong> to find trending ideas.</p>
        </CardContent>
      </Card>
    </div>
  );
}
