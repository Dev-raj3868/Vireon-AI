import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Eye, Flame, Calendar, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface PredictionRecord {
  id: string;
  tool_name: string;
  input: any;
  result: any;
  score: number | null;
  platform: string | null;
  created_at: string;
}

const toolLabels: Record<string, string> = {
  "viral-predictor": "Viral Predictor",
  "revenue-simulator": "Revenue Simulator",
  "topic-explorer": "Topic Explorer",
  "competitor-gap": "Competitor Gap",
  "script-optimizer": "Script Optimizer",
  "thumbnail-ai": "Thumbnail AI",
};

export default function Analytics() {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("prediction_history")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setPredictions((data as PredictionRecord[]) || []);
        setLoading(false);
      });
  }, [user]);

  const totalPredictions = predictions.length;
  const avgScore = predictions.filter(p => p.score).length > 0
    ? Math.round(predictions.filter(p => p.score).reduce((a, b) => a + (b.score || 0), 0) / predictions.filter(p => p.score).length)
    : 0;
  const thisMonth = predictions.filter(p => {
    const d = new Date(p.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  // Weekly chart data
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1);
  const weeklyData = days.map((day, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    const count = predictions.filter(p => p.created_at.startsWith(dateStr)).length;
    return { day, count };
  });
  const maxCount = Math.max(...weeklyData.map(d => d.count), 1);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your content analysis performance over time.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Predictions", value: String(totalPredictions), icon: Flame, color: "text-orange-500" },
          { label: "Avg Score", value: avgScore ? String(avgScore) : "—", icon: TrendingUp, color: "text-primary" },
          { label: "Tools Used", value: String(new Set(predictions.map(p => p.tool_name)).size), icon: Eye, color: "text-emerald-500" },
          { label: "This Month", value: String(thisMonth), icon: Calendar, color: "text-violet-500" },
        ].map((s) => (
          <Card key={s.label} className="hover:shadow-glow-sm transition-all duration-300">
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
        <CardHeader><CardTitle className="text-lg font-display">This Week</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-40">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium mb-1">{d.count}</span>
                <div className="w-full gradient-primary rounded-t transition-all duration-500" style={{ height: `${(d.count / maxCount) * 100}%`, minHeight: d.count > 0 ? 8 : 2 }} />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-lg font-display">Recent Predictions</CardTitle></CardHeader>
        <CardContent>
          {predictions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No predictions yet. Start with the <strong>Viral Predictor</strong> to begin tracking.</p>
          ) : (
            <div className="space-y-3">
              {predictions.slice(0, 10).map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-xs">{toolLabels[p.tool_name] || p.tool_name}</Badge>
                    <span className="text-sm truncate max-w-[200px]">
                      {p.input?.title || p.input?.niche || p.input?.script?.slice(0, 40) || "Analysis"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {p.score && <span className="text-sm font-bold font-display text-primary">{p.score}/100</span>}
                    <span className="text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
