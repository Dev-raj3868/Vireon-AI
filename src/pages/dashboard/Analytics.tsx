import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Eye, Flame, Calendar } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const mockWeekly = [
  { day: "Mon", predictions: 3, avgScore: 72 },
  { day: "Tue", predictions: 5, avgScore: 68 },
  { day: "Wed", predictions: 2, avgScore: 85 },
  { day: "Thu", predictions: 4, avgScore: 74 },
  { day: "Fri", predictions: 6, avgScore: 79 },
  { day: "Sat", predictions: 1, avgScore: 91 },
  { day: "Sun", predictions: 3, avgScore: 77 },
];

export default function Analytics() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your content analysis performance over time.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Predictions", value: "24", icon: Flame, color: "text-orange-500" },
          { label: "Avg Virality Score", value: "76", icon: TrendingUp, color: "text-primary" },
          { label: "Total Views Predicted", value: "2.4M", icon: Eye, color: "text-emerald-500" },
          { label: "This Month", value: "12", icon: Calendar, color: "text-violet-500" },
        ].map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold font-display">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg font-display">Weekly Activity</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-40">
            {mockWeekly.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full gradient-primary rounded-t" style={{ height: `${(d.predictions / 6) * 100}%`, minHeight: 8 }} />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-lg font-display">Recent Predictions</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Your recent predictions will appear here as you use the tools. Start with the <strong>Viral Predictor</strong> to begin tracking your analytics.</p>
        </CardContent>
      </Card>
    </div>
  );
}
