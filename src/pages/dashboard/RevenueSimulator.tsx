import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IndianRupee, TrendingUp, Loader2 } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";

interface RevenueResult {
  ad_revenue: { low: number; mid: number; high: number };
  sponsorship: { low: number; mid: number; high: number };
  affiliate: { low: number; mid: number; high: number };
  total_estimated: { low: number; mid: number; high: number };
  cpm_estimate: string;
  monetization_tips: string[];
}

export default function RevenueSimulator() {
  const [platform, setPlatform] = useState("youtube");
  const [niche, setNiche] = useState("");
  const [views, setViews] = useState("");
  const [engagement, setEngagement] = useState("");
  const { data, loading, run } = useAITool<RevenueResult>("revenue-simulator");

  const handleSimulate = () => {
    if (!views) return;
    run({ platform, niche, estimated_views: views, engagement_rate: engagement });
  };

  const formatCurrency = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  const revenueRows = data ? [
    { label: "Ad Revenue", ...data.ad_revenue },
    { label: "Sponsorship", ...data.sponsorship },
    { label: "Affiliate", ...data.affiliate },
    { label: "Total", ...data.total_estimated },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Revenue Simulator</h1>
        <p className="text-muted-foreground mt-1">Forecast your content earnings across monetization channels.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg font-display">Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="x">X (Twitter)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Niche</Label>
              <Input placeholder="e.g. Tech, Finance..." value={niche} onChange={(e) => setNiche(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Estimated Views</Label>
              <Input placeholder="e.g. 100000" type="number" value={views} onChange={(e) => setViews(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Engagement Rate (%)</Label>
              <Input placeholder="e.g. 5.5" value={engagement} onChange={(e) => setEngagement(e.target.value)} />
            </div>
            <Button className="w-full gradient-primary" onClick={handleSimulate} disabled={loading || !views}>
              {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Simulating...</> : <><IndianRupee className="h-4 w-4 mr-2" />Simulate Revenue</>}
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {data ? (
            <>
              <div className="grid sm:grid-cols-3 gap-4">
                <Card className="text-center hover:shadow-glow-sm transition-all duration-300">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Conservative</p>
                    <p className="text-2xl font-bold font-display text-muted-foreground">{formatCurrency(data.total_estimated.low)}</p>
                  </CardContent>
                </Card>
                <Card className="text-center border-primary/20 hover:shadow-glow-sm transition-all duration-300">
                  <CardContent className="pt-6">
                    <p className="text-sm text-primary font-medium">Expected</p>
                    <p className="text-3xl font-bold font-display text-primary">{formatCurrency(data.total_estimated.mid)}</p>
                  </CardContent>
                </Card>
                <Card className="text-center hover:shadow-glow-sm transition-all duration-300">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Optimistic</p>
                    <p className="text-2xl font-bold font-display text-emerald-600">{formatCurrency(data.total_estimated.high)}</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader><CardTitle className="text-lg font-display">Revenue Breakdown</CardTitle></CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead><tr className="border-b"><th className="text-left py-2">Source</th><th className="text-right py-2">Low</th><th className="text-right py-2">Mid</th><th className="text-right py-2">High</th></tr></thead>
                      <tbody>
                        {revenueRows.map((r) => (
                          <tr key={r.label} className={r.label === "Total" ? "border-t font-bold" : ""}>
                            <td className="py-2">{r.label}</td>
                            <td className="text-right">{formatCurrency(r.low)}</td>
                            <td className="text-right">{formatCurrency(r.mid)}</td>
                            <td className="text-right">{formatCurrency(r.high)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">Estimated CPM: {data.cpm_estimate}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-lg font-display flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" />Monetization Tips</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {data.monetization_tips.map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm"><IndianRupee className="h-4 w-4 text-primary mt-0.5 shrink-0" />{t}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="flex items-center justify-center min-h-[300px]">
              <div className="text-center text-muted-foreground">
                <IndianRupee className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p className="font-display font-semibold">No simulation yet</p>
                <p className="text-sm">Enter parameters and simulate revenue</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
