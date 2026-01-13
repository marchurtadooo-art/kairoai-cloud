import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AuditRequest {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { nombre, email, telefono, empresa }: AuditRequest = await req.json();

    // Validate input
    if (!nombre || !email || !telefono || !empresa) {
      return new Response(
        JSON.stringify({ error: "Todos los campos son requeridos" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Send notification email to admin
    const emailResponse = await resend.emails.send({
      from: "KAI Auditorías <onboarding@resend.dev>",
      to: ["marchurtadooo@gmail.com"],
      subject: `Nueva Solicitud de Auditoría - ${empresa}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #d4af37; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">
            Nueva Solicitud de Auditoría
          </h1>
          
          <div style="background: #1a1a1a; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <h2 style="color: #ffffff; margin-top: 0;">Datos del Cliente</h2>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Nombre:</strong> ${nombre}
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Email:</strong> 
              <a href="mailto:${email}" style="color: #ffffff;">${email}</a>
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Teléfono:</strong> 
              <a href="tel:${telefono}" style="color: #ffffff;">${telefono}</a>
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Empresa:</strong> ${empresa}
            </p>
          </div>
          
          <p style="color: #888888; font-size: 12px; text-align: center;">
            Este email fue enviado automáticamente desde el formulario de KAIRO AI.
          </p>
        </div>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ error: "No se pudo enviar la solicitud. Por favor, intenta de nuevo más tarde." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
