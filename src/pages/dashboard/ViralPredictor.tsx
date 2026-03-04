import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, TrendingUp, Eye, Clock, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";
import { ViralityGauge } from "@/components/ViralityGauge";

interface ViralResult {
  virality_score: number;
  predicted_views_48h: string;
  predicted_views_7d: string;
  engagement_rate: string;
  hook_strength: string;
  title_score: number;
  description_score: number;
  strengths: string[];
  improvements: string[];
  best_posting_time: string;
  similar_viral_content?: string;
}

export default function ViralPredictor() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const [niche, setNiche] = useState("");
  const { data, loading, run } = useAITool<ViralResult>("viral-predictor");

  const handlePredict = () => {
    if (!title.trim()) return;
    run({ title, description, platform, niche });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Viral Predictor</h1>
        <p className="text-muted-foreground mt-1">Get an AI-powered virality score before you publish.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-display">Content Details</CardTitle>
            <CardDescription>Paste your content info to analyze</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input placeholder="Your content title..." value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Description / Hook</Label>
              <Textarea placeholder="First few lines or description..." value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </div>
            <div className="grid grid-cols-2 gap-4">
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
                <Label>Niche (optional)</Label>
                <Input placeholder="e.g. Tech, Gaming..." value={niche} onChange={(e) => setNiche(e.target.value)} />
              </div>
            </div>
            <Button className="w-full gradient-primary" onClick={handlePredict} disabled={loading || !title.trim()}>
              {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Analyzing...</> : <><Flame className="h-4 w-4 mr-2" />Predict Virality</>}
            </Button>
          </CardContent>
        </Card>

        {data ? (
          <Card className="border-primary/20">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-lg font-display">Virality Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <ViralityGauge score={data.virality_score} size={180} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-muted rounded-lg p-3 text-center">
                  <Eye className="h-4 w-4 mx-auto text-primary mb-1" />
                  <p className="text-xs text-muted-foreground">48h Views</p>
                  <p className="font-bold font-display">{data.predicted_views_48h}</p>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <TrendingUp className="h-4 w-4 mx-auto text-primary mb-1" />
                  <p className="text-xs text-muted-foreground">7d Views</p>
                  <p className="font-bold font-display">{data.predicted_views_7d}</p>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <Flame className="h-4 w-4 mx-auto text-orange-500 mb-1" />
                  <p className="text-xs text-muted-foreground">Engagement</p>
                  <p className="font-bold font-display">{data.engagement_rate}</p>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <Clock className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                  <p className="text-xs text-muted-foreground">Best Time</p>
                  <p className="font-bold font-display text-sm">{data.best_posting_time}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span>Title Score</span><span className="font-semibold">{data.title_score}/100</span></div>
                <Progress value={data.title_score} />
                <div className="flex justify-between text-sm"><span>Description Score</span><span className="font-semibold">{data.description_score}/100</span></div>
                <Progress value={data.description_score} />
              </div>
              <Badge variant={data.hook_strength === "exceptional" || data.hook_strength === "strong" ? "default" : "secondary"}>
                Hook: {data.hook_strength}
              </Badge>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex items-center justify-center min-h-[300px]">
            <div className="text-center text-muted-foreground">
              <Flame className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="font-display font-semibold">No prediction yet</p>
              <p className="text-sm">Enter your content details and click predict</p>
            </div>
          </Card>
        )}
      </div>

      {data && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-display flex items-center gap-2"><CheckCircle className="h-5 w-5 text-emerald-500" />Strengths</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />{s}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-display flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-amber-500" />Improvements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.improvements.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm"><AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />{s}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
