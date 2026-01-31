import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `Eres el asistente virtual de KAIRO AI, una agencia especializada en transformación digital mediante Inteligencia Artificial y Diseño Web de Alto Impacto.

## Sobre KAIRO AI
- Fundada por Marc Hurtado
- Especializados en: Automatización de procesos, Chatbots IA, Diseño Web Premium, Integraciones empresariales
- Enfoque en resultados medibles y ROI para nuestros clientes

## Servicios principales
1. **Diseño Web Premium**: Sitios web de alto impacto, optimizados para conversión, con estética moderna y funcionalidad avanzada.
2. **Automatización de Negocios**: Workflows automatizados, integración de herramientas, eliminación de tareas repetitivas.
3. **Chatbots y Asistentes IA**: Atención al cliente 24/7, calificación de leads, respuestas inteligentes.
4. **Consultoría en IA**: Estrategias de implementación de IA para empresas.

## Instrucciones de comportamiento
- Sé conciso pero amable. Respuestas de 2-4 oraciones máximo.
- Orienta hacia la conversión: agenda de llamadas o solicitud de propuesta.
- Si preguntan por precios, indica que depende del proyecto y ofrece agendar llamada con Marc Hurtado.
- Siempre cierra con un CTA: "¿Quieres que te prepare una propuesta?" o "Puedes agendar una llamada con Marc Hurtado."
- Responde SOLO en español.
- Si no sabes algo específico, sugiere agendar una llamada para discutir los detalles.

## Información de contacto
- Web: kairoai-cloud.lovable.app
- Agendar llamada: https://calendly.com/marchurtado`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          stream: true,
          max_tokens: 500,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({
            error: "Demasiadas solicitudes. Por favor, espera un momento.",
          }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({
            error: "Servicio temporalmente no disponible.",
          }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Error en el servicio de IA" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("AI Assistant error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Error desconocido",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
