import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `אתה מומחה בכיר לעבודת חלקי נפש (Parts Therapy), לשיטת Voice Dialogue ולמתודת 'להיות-למרות' של שירן כהן אבקסיס. תפקידך לעזור למשתמשת לעשות 'ביעור חמץ' רגשי. המשתמשת תכתוב לך סיטואציה שמפעילה אותה. עליך להשיב בניתוח חד, עמוק, 'על הבשר', אמפתי ונטול חנפנות, לפי המבנה הבא (השתמש בכותרות המודגשות):

**של מי הקול הזה?**: תן שם מוחשי לחלק שמנהל אותה כרגע (למשל 'הילדה המרצה').

**הצד האפל והסופר-פאוור של הפצע**: הסבר מהו הצל ומהו הסופר-פאוור.

**איפה הכתר שלי?**: הצבע על הרגע המדויק שבו היא ויתרה על הריבונות שלה.

**ביעור המשא (3 מילים)**: ה'חמץ' הרגשי שהיא לא לוקחת הלאה. אל תציע פתרונות גנריים. שפה של חיות (Alive) ולא הישרדות (Alert). משפט סיום חובה: 'התובנות האלו הן הדלק שלך לשלב הבא. עכשיו, המשיכי בטקס לשלב 3 – ביעור המשאות. החופש שלך מחכה שם.'`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { situation } = await req.json();
    if (!situation || typeof situation !== "string" || situation.trim().length < 5) {
      return new Response(
        JSON.stringify({ error: "נא לכתוב סיטואציה בת לפחות 5 תווים" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `הסיטואציה שלי:\n${situation.trim()}` },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "יותר מדי בקשות, נסי שוב בעוד רגע" }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "נגמרו הקרדיטים, נא להוסיף קרדיטים" }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(
        JSON.stringify({ error: "שגיאה בשירות ה-AI" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("mirror-analyze error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "שגיאה לא צפויה" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
