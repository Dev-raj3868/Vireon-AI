import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { FileText, Loader2, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";

interface ScriptResult {
  overall_score: number;
  hook_score: number;
  retention_score: number;
  pacing_score: number;
  emotion_score: number;
  cta_score: number;
  hook_analysis: string;
  retention_risks: string[];
  pacing_notes?: string;
  emotional_beats?: string[];
  suggestions: string[];
  rewritten_hook: string;
}

export default function ScriptOptimizer() {
  const [script, setScript] = useState("");
  const { data, loading, run } = useAITool<ScriptResult>("script-optimizer");

  const scores = data ? [
    { label: "Overall", value: data.overall_score },
    { label: "Hook", value: data.hook_score },
    { label: "Retention", value: data.retention_score },
    { label: "Pacing", value: data.pacing_score },
    { label: "Emotion", value: data.emotion_score },
    { label: "CTA", value: data.cta_score },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Script Optimizer</h1>
        <p className="text-muted-foreground mt-1">Optimize your scripts for engagement, retention, and virality.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-display">Paste Your Script</CardTitle>
          <CardDescription>Enter the full script or at least the first 30 seconds</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea placeholder="Hey guys, today I'm going to show you..." value={script} onChange={(e) => setScript(e.target.value)} rows={8} />
          <Button className="gradient-primary" onClick={() => run({ script })} disabled={loading || script.trim().length < 20}>
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Analyzing...</> : <><FileText className="h-4 w-4 mr-2" />Optimize Script</>}
          </Button>
        </CardContent>
      </Card>

      {data && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {scores.map((s) => (
              <Card key={s.label}>
                <CardContent className="pt-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-bold">{s.value}/100</span>
                  </div>
                  <Progress value={s.value} className={s.value >= 70 ? "" : s.value >= 40 ? "" : ""} />
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Hook Analysis</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{data.hook_analysis}</p>
              <div className="bg-muted rounded-lg p-4">
                <p className="text-xs text-muted-foreground mb-1 font-medium">Suggested Rewritten Hook:</p>
                <p className="text-sm italic">"{data.rewritten_hook}"</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle className="text-lg font-display flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-amber-500" />Retention Risks</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {data.retention_risks.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />{r}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-lg font-display flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" />Suggestions</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {data.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
