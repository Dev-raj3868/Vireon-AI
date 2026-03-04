import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Target, Loader2, Eye } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";

interface Gap {
  topic: string;
  opportunity_score: number;
  audience_demand: string;
  competitor_coverage: string;
  suggested_angle: string;
  estimated_views: string;
}

interface GapResult { gaps: Gap[]; market_summary: string; }

export default function CompetitorGap() {
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const { data, loading, run } = useAITool<GapResult>("competitor-gap");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Competitor Gap Analysis</h1>
        <p className="text-muted-foreground mt-1">Find untapped opportunities your competitors are missing.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 space-y-2">
              <Label>Niche / Competitor Channel</Label>
              <Input placeholder="e.g. Tech Reviews, @competitor..." value={niche} onChange={(e) => setNiche(e.target.value)} />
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
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Target className="h-4 w-4 mr-2" />Analyze</>}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {data && (
        <>
          {data.market_summary && (
            <Card className="border-primary/20"><CardContent className="pt-6"><p className="text-sm">{data.market_summary}</p></CardContent></Card>
          )}
          <div className="space-y-4">
            {data.gaps.map((g, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-semibold">{g.topic}</h3>
                        <Badge variant="secondary">{g.estimated_views} views</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{g.suggested_angle}</p>
                      <div className="flex gap-3 text-xs">
                        <span>Demand: <strong>{g.audience_demand}</strong></span>
                        <span>Competition: <strong>{g.competitor_coverage}</strong></span>
                      </div>
                    </div>
                    <div className="w-full md:w-40 space-y-1 text-center">
                      <p className="text-xs text-muted-foreground">Opportunity</p>
                      <p className="text-2xl font-bold font-display text-primary">{g.opportunity_score}</p>
                      <Progress value={g.opportunity_score} />
                    </div>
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
            <Target className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-display font-semibold">Enter a niche to find gaps</p>
          </div>
        </Card>
      )}
    </div>
  );
}
