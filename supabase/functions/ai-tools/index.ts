import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPTS: Record<string, string> = {
  "viral-predictor": `You are an expert content virality analyst. Analyze the given content (title, description, platform) and return a detailed virality prediction. You MUST use the predict_virality tool to return structured data.`,
  "revenue-simulator": `You are a content monetization expert. Based on the given content details (platform, niche, estimated views, engagement rate), predict revenue in Indian Rupees (₹) across different monetization methods. You MUST use the predict_revenue tool.`,
  "topic-explorer": `You are a trending topic researcher. Given a niche and platform, suggest trending topics with competition level and search volume estimates. You MUST use the suggest_topics tool.`,
  "competitor-gap": `You are a competitive analysis expert. Given a niche and platform, identify content gaps and opportunities competitors are missing. You MUST use the analyze_gaps tool.`,
  "script-optimizer": `You are a video script optimization expert. Analyze the given script for hook strength, retention risk, pacing, and emotional impact. You MUST use the optimize_script tool.`,
  "thumbnail-ai": `You are a thumbnail optimization expert. Based on the title, niche, and platform, suggest thumbnail concepts and predict CTR. You MUST use the analyze_thumbnail tool.`,
};

const TOOLS: Record<string, any[]> = {
  "viral-predictor": [{
    type: "function",
    function: {
      name: "predict_virality",
      description: "Return virality prediction data",
      parameters: {
        type: "object",
        properties: {
          virality_score: { type: "number", description: "Score from 0-100" },
          predicted_views_48h: { type: "string", description: "e.g. 125K" },
          predicted_views_7d: { type: "string", description: "e.g. 500K" },
          engagement_rate: { type: "string", description: "e.g. 7.2%" },
          hook_strength: { type: "string", enum: ["weak", "moderate", "strong", "exceptional"] },
          title_score: { type: "number", description: "Title effectiveness 0-100" },
          description_score: { type: "number", description: "Description effectiveness 0-100" },
          strengths: { type: "array", items: { type: "string" }, description: "3-5 content strengths" },
          improvements: { type: "array", items: { type: "string" }, description: "3-5 improvement suggestions" },
          best_posting_time: { type: "string", description: "Recommended posting time" },
          similar_viral_content: { type: "string", description: "Reference to similar viral content" },
        },
        required: ["virality_score", "predicted_views_48h", "predicted_views_7d", "engagement_rate", "hook_strength", "title_score", "description_score", "strengths", "improvements", "best_posting_time"],
        additionalProperties: false,
      },
    },
  }],
  "revenue-simulator": [{
    type: "function",
    function: {
      name: "predict_revenue",
      description: "Return revenue prediction data in Indian Rupees",
      parameters: {
        type: "object",
        properties: {
          ad_revenue: { type: "object", properties: { low: { type: "number" }, mid: { type: "number" }, high: { type: "number" } }, required: ["low", "mid", "high"], additionalProperties: false },
          sponsorship: { type: "object", properties: { low: { type: "number" }, mid: { type: "number" }, high: { type: "number" } }, required: ["low", "mid", "high"], additionalProperties: false },
          affiliate: { type: "object", properties: { low: { type: "number" }, mid: { type: "number" }, high: { type: "number" } }, required: ["low", "mid", "high"], additionalProperties: false },
          total_estimated: { type: "object", properties: { low: { type: "number" }, mid: { type: "number" }, high: { type: "number" } }, required: ["low", "mid", "high"], additionalProperties: false },
          cpm_estimate: { type: "string" },
          monetization_tips: { type: "array", items: { type: "string" } },
        },
        required: ["ad_revenue", "sponsorship", "affiliate", "total_estimated", "cpm_estimate", "monetization_tips"],
        additionalProperties: false,
      },
    },
  }],
  "topic-explorer": [{
    type: "function",
    function: {
      name: "suggest_topics",
      description: "Return trending topic suggestions",
      parameters: {
        type: "object",
        properties: {
          topics: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                search_volume: { type: "string", enum: ["low", "medium", "high", "very_high"] },
                competition: { type: "string", enum: ["low", "medium", "high"] },
                trend: { type: "string", enum: ["rising", "stable", "declining", "breakout"] },
                estimated_views: { type: "string" },
                content_angle: { type: "string" },
              },
              required: ["title", "search_volume", "competition", "trend", "estimated_views", "content_angle"],
              additionalProperties: false,
            },
          },
          niche_insights: { type: "string" },
        },
        required: ["topics", "niche_insights"],
        additionalProperties: false,
      },
    },
  }],
  "competitor-gap": [{
    type: "function",
    function: {
      name: "analyze_gaps",
      description: "Return competitor gap analysis",
      parameters: {
        type: "object",
        properties: {
          gaps: {
            type: "array",
            items: {
              type: "object",
              properties: {
                topic: { type: "string" },
                opportunity_score: { type: "number" },
                audience_demand: { type: "string", enum: ["low", "medium", "high", "very_high"] },
                competitor_coverage: { type: "string", enum: ["none", "low", "medium", "high"] },
                suggested_angle: { type: "string" },
                estimated_views: { type: "string" },
              },
              required: ["topic", "opportunity_score", "audience_demand", "competitor_coverage", "suggested_angle", "estimated_views"],
              additionalProperties: false,
            },
          },
          market_summary: { type: "string" },
        },
        required: ["gaps", "market_summary"],
        additionalProperties: false,
      },
    },
  }],
  "script-optimizer": [{
    type: "function",
    function: {
      name: "optimize_script",
      description: "Return script optimization analysis",
      parameters: {
        type: "object",
        properties: {
          overall_score: { type: "number" },
          hook_score: { type: "number" },
          retention_score: { type: "number" },
          pacing_score: { type: "number" },
          emotion_score: { type: "number" },
          cta_score: { type: "number" },
          hook_analysis: { type: "string" },
          retention_risks: { type: "array", items: { type: "string" } },
          pacing_notes: { type: "string" },
          emotional_beats: { type: "array", items: { type: "string" } },
          suggestions: { type: "array", items: { type: "string" } },
          rewritten_hook: { type: "string" },
        },
        required: ["overall_score", "hook_score", "retention_score", "pacing_score", "emotion_score", "cta_score", "hook_analysis", "retention_risks", "suggestions", "rewritten_hook"],
        additionalProperties: false,
      },
    },
  }],
  "thumbnail-ai": [{
    type: "function",
    function: {
      name: "analyze_thumbnail",
      description: "Return thumbnail analysis and suggestions",
      parameters: {
        type: "object",
        properties: {
          predicted_ctr: { type: "string" },
          concepts: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                description: { type: "string" },
                estimated_ctr: { type: "string" },
                colors: { type: "array", items: { type: "string" } },
                text_overlay: { type: "string" },
              },
              required: ["title", "description", "estimated_ctr", "colors", "text_overlay"],
              additionalProperties: false,
            },
          },
          best_practices: { type: "array", items: { type: "string" } },
        },
        required: ["predicted_ctr", "concepts", "best_practices"],
        additionalProperties: false,
      },
    },
  }],
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { tool, input } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = SYSTEM_PROMPTS[tool];
    const tools = TOOLS[tool];
    if (!systemPrompt || !tools) throw new Error(`Unknown tool: ${tool}`);

    const toolName = tools[0].function.name;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify(input) },
        ],
        tools,
        tool_choice: { type: "function", function: { name: toolName } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "API credits exhausted. Please add credits to continue." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("OpenAI API error:", response.status, t);
      throw new Error("OpenAI API error");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in response");

    const result = JSON.parse(toolCall.function.arguments);
    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("ai-tools error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
