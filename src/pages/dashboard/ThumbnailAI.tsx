import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Image, Loader2, Palette, Type, MousePointerClick } from "lucide-react";
import { useAITool } from "@/hooks/useAITool";

interface ThumbnailConcept {
  title: string;
  description: string;
  estimated_ctr: string;
  colors: string[];
  text_overlay: string;
}

interface ThumbnailResult {
  predicted_ctr: string;
  concepts: ThumbnailConcept[];
  best_practices: string[];
}

export default function ThumbnailAI() {
  const [title, setTitle] = useState("");
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const { data, loading, run } = useAITool<ThumbnailResult>("thumbnail-ai");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Thumbnail AI</h1>
        <p className="text-muted-foreground mt-1">Get AI-generated thumbnail concepts and CTR predictions.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 space-y-2">
              <Label>Video Title</Label>
              <Input placeholder="Your video title..." value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="w-full sm:w-40 space-y-2">
              <Label>Niche</Label>
              <Input placeholder="e.g. Tech" value={niche} onChange={(e) => setNiche(e.target.value)} />
            </div>
            <div className="w-full sm:w-40 space-y-2">
              <Label>Platform</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="gradient-primary w-full sm:w-auto" onClick={() => run({ title, niche, platform })} disabled={loading || !title.trim()}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Image className="h-4 w-4 mr-2" />Analyze</>}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {data && (
        <>
          <Card className="border-primary/20">
            <CardContent className="pt-6 text-center">
              <MousePointerClick className="h-6 w-6 mx-auto text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Predicted CTR Range</p>
              <p className="text-3xl font-bold font-display text-primary">{data.predicted_ctr}</p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.concepts.map((c, i) => (
              <Card key={i} className="hover:shadow-glow-sm transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-display">{c.title}</CardTitle>
                    <Badge>{c.estimated_ctr} CTR</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-muted-foreground" />
                    <div className="flex gap-1">
                      {c.colors.map((color, ci) => (
                        <span key={ci} className="text-xs px-2 py-0.5 rounded bg-muted">{color}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Type className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs">{c.text_overlay}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Best Practices</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.best_practices.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm"><Image className="h-4 w-4 text-primary mt-0.5 shrink-0" />{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </>
      )}

      {!data && !loading && (
        <Card className="flex items-center justify-center min-h-[200px]">
          <div className="text-center text-muted-foreground">
            <Image className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-display font-semibold">Enter a title to get thumbnail concepts</p>
          </div>
        </Card>
      )}
    </div>
  );
}
