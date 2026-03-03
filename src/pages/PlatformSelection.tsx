import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

const platforms = [
  { id: "youtube", name: "YouTube", emoji: "▶️", color: "hsl(0 72% 51%)" },
  { id: "instagram", name: "Instagram", emoji: "📸", color: "hsl(330 80% 55%)" },
  { id: "tiktok", name: "TikTok", emoji: "🎵", color: "hsl(180 60% 45%)" },
  { id: "linkedin", name: "LinkedIn", emoji: "💼", color: "hsl(210 80% 45%)" },
  { id: "x", name: "X (Twitter)", emoji: "✖️", color: "hsl(220 10% 20%)" },
];

interface Props {
  onSelect: (platform: string) => void;
}

export default function PlatformSelection({ onSelect }: Props) {
  const { user } = useAuth();
  const [selected, setSelected] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleContinue = async () => {
    if (!selected || !user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ selected_platform: selected })
      .eq("id", user.id);
    setSaving(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      onSelect(selected);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <img src={logo} alt="Vireon AI" className="h-10 mx-auto mb-4" />
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Choose Your Platform
          </h1>
          <p className="text-muted-foreground">
            Select the platform you'd like to optimize your content for. You can change this later.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {platforms.map((p) => (
            <motion.div key={p.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Card
                className={`cursor-pointer transition-all duration-200 ${
                  selected === p.id
                    ? "ring-2 ring-primary shadow-glow-sm"
                    : "hover:border-primary/50"
                }`}
                onClick={() => setSelected(p.id)}
              >
                <CardContent className="flex flex-col items-center justify-center py-8 gap-3">
                  <span className="text-4xl">{p.emoji}</span>
                  <span className="font-display font-semibold text-foreground">{p.name}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="gradient-primary shadow-glow-sm px-10"
            disabled={!selected || saving}
            onClick={handleContinue}
          >
            {saving ? "Setting up…" : "Continue to Dashboard"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
