import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export function useAITool<T = any>(toolName: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async (input: Record<string, any>) => {
    setLoading(true);
    setData(null);
    try {
      const { data: result, error } = await supabase.functions.invoke("ai-tools", {
        body: { tool: toolName, input },
      });
      if (error) throw error;
      if (result?.error) throw new Error(result.error);
      setData(result as T);

      // Save prediction to history
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const score = (result as any)?.virality_score ?? (result as any)?.overall_score ?? null;
          await supabase.from("prediction_history").insert({
            user_id: user.id,
            tool_name: toolName,
            input: input as any,
            result: result as any,
            score,
            platform: input.platform || null,
          });
        }
      } catch (saveErr) {
        console.warn("Failed to save prediction history:", saveErr);
      }

      return result as T;
    } catch (e: any) {
      toast({ title: "Analysis failed", description: e.message, variant: "destructive" });
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, run };
}
