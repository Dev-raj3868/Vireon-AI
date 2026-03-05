import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { action, order_id, plan, customer_name, customer_email, customer_phone, return_url } = await req.json();

    const APP_ID = Deno.env.get("CASHFREE_APP_ID");
    const SECRET_KEY = Deno.env.get("CASHFREE_SECRET_KEY");
    if (!APP_ID || !SECRET_KEY) throw new Error("Cashfree credentials not configured");

    // Use production URL: https://api.cashfree.com
    // Use sandbox URL: https://sandbox.cashfree.com
    const BASE_URL = "https://sandbox.cashfree.com/pg";

    if (action === "create_order") {
      const planPrices: Record<string, number> = {
        pro: 2499,
        agency: 8499,
      };

      const amount = planPrices[plan];
      if (!amount) throw new Error("Invalid plan");

      const orderId = `order_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      const response = await fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: {
          "x-client-id": APP_ID,
          "x-client-secret": SECRET_KEY,
          "x-api-version": "2023-08-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_id: orderId,
          order_amount: amount,
          order_currency: "INR",
          customer_details: {
            customer_id: customer_email.replace(/[^a-zA-Z0-9]/g, "_"),
            customer_name: customer_name || "Customer",
            customer_email,
            customer_phone: customer_phone || "9999999999",
          },
          order_meta: {
            return_url: return_url || `${req.headers.get("origin")}/dashboard/billing?order_id={order_id}`,
          },
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        console.error("Cashfree error:", err);
        throw new Error("Failed to create payment order");
      }

      const data = await response.json();
      return new Response(JSON.stringify({
        order_id: data.order_id,
        payment_session_id: data.payment_session_id,
        order_status: data.order_status,
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "verify_order") {
      if (!order_id) throw new Error("order_id required");

      const response = await fetch(`${BASE_URL}/orders/${order_id}`, {
        method: "GET",
        headers: {
          "x-client-id": APP_ID,
          "x-client-secret": SECRET_KEY,
          "x-api-version": "2023-08-01",
        },
      });

      if (!response.ok) throw new Error("Failed to verify order");

      const data = await response.json();
      return new Response(JSON.stringify({
        order_id: data.order_id,
        order_status: data.order_status,
        order_amount: data.order_amount,
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    throw new Error("Invalid action");
  } catch (e) {
    console.error("cashfree error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
