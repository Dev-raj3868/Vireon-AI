import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Compass, TrendingUp, Loader2, Eye, BarChart3 } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";

interface Topic {
  title: string;
  search_volume: string;
  competition: string;
  trend: string;
  estimated_views: string;
  content_angle: string;
}

interface TopicResult {
  topics: Topic[];
  niche_insights: string;
}

const trendColors: Record<string, string> = { rising: "default", stable: "secondary", declining: "destructive", breakout: "default" };
const competitionColors: Record<string, string> = { low: "text-emerald-600", medium: "text-amber-600", high: "text-destructive" };

export default function TopicExplorer() {
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const { data, loading, run } = useAITool<TopicResult>("topic-explorer");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Topic Explorer</h1>
        <p className="text-muted-foreground mt-1">Discover trending topics in your niche with AI analysis.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 space-y-2">
              <Label>Niche</Label>
              <Input placeholder="e.g. Personal Finance, Gaming, Fitness..." value={niche} onChange={(e) => setNiche(e.target.value)} />
            </div>
            <div className="w-full sm:w-48 space-y-2">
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
            <div className="flex items-end">
              <Button className="gradient-primary w-full sm:w-auto" onClick={() => run({ niche, platform })} disabled={loading || !niche.trim()}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Compass className="h-4 w-4 mr-2" />Explore</>}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {data && (
        <>
          {data.niche_insights && (
            <Card className="border-primary/20"><CardContent className="pt-6"><p className="text-sm">{data.niche_insights}</p></CardContent></Card>
          )}
          <div className="grid md:grid-cols-2 gap-4">
            {data.topics.map((t, i) => (
              <Card key={i} className="hover:shadow-glow-sm transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-display leading-snug">{t.title}</CardTitle>
                    <Badge variant={trendColors[t.trend] as any}>{t.trend}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{t.content_angle}</p>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1"><BarChart3 className="h-3 w-3" />Volume: <strong>{t.search_volume}</strong></span>
                    <span className={`flex items-center gap-1 ${competitionColors[t.competition]}`}><TrendingUp className="h-3 w-3" />Comp: <strong>{t.competition}</strong></span>
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{t.estimated_views}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {!data && !loading && (
        <Card className="flex items-center justify-center min-h-[200px]">
          <div className="text-center text-muted-foreground">
            <Compass className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-display font-semibold">Enter a niche to explore topics</p>
          </div>
        </Card>
      )}
    </div>
  );
}
