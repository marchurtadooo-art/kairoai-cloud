import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { z } from "https://esm.sh/zod@3.25.76";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

// In-memory rate limiting store (resets on function cold start)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 5; // Max requests per window
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour in milliseconds

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Input validation schema
const AuditRequestSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es requerido")
    .max(100, "El nombre es demasiado largo")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/, "El nombre contiene caracteres no válidos"),
  email: z
    .string()
    .email("El formato del email no es válido")
    .max(255, "El email es demasiado largo"),
  telefono: z
    .string()
    .min(7, "El teléfono es demasiado corto")
    .max(20, "El teléfono es demasiado largo")
    .regex(/^[0-9+\s()-]+$/, "El teléfono contiene caracteres no válidos"),
  empresa: z
    .string()
    .min(1, "La empresa es requerida")
    .max(200, "El nombre de la empresa es demasiado largo"),
});

// HTML escape function to prevent XSS in email templates
const escapeHtml = (text: string): string => {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return text.replace(/[&<>"']/g, (char) => entities[char] || char);
};

// Rate limiting function
const checkRateLimit = (clientIP: string): { allowed: boolean; remaining: number } => {
  const now = Date.now();
  const record = rateLimitStore.get(clientIP);

  // Clean up expired entries periodically
  if (Math.random() < 0.1) {
    for (const [ip, data] of rateLimitStore.entries()) {
      if (now > data.resetTime) {
        rateLimitStore.delete(ip);
      }
    }
  }

  if (!record || now > record.resetTime) {
    // First request or window expired
    rateLimitStore.set(clientIP, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count += 1;
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count };
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Get client IP for rate limiting
  const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                   req.headers.get("x-real-ip") || 
                   "unknown";

  // Check rate limit
  const rateLimit = checkRateLimit(clientIP);
  if (!rateLimit.allowed) {
    console.warn(`Rate limit exceeded for IP: ${clientIP}`);
    return new Response(
      JSON.stringify({ error: "Has excedido el límite de solicitudes. Por favor, intenta más tarde." }),
      {
        status: 429,
        headers: { 
          "Content-Type": "application/json", 
          "Retry-After": "3600",
          ...corsHeaders 
        },
      }
    );
  }

  try {
    const body = await req.json();

    // Validate input with zod schema
    const validationResult = AuditRequestSchema.safeParse(body);
    
    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0]?.message || "Datos de entrada inválidos";
      console.warn(`Validation failed for IP ${clientIP}:`, validationResult.error.errors);
      return new Response(
        JSON.stringify({ error: firstError }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const { nombre, email, telefono, empresa } = validationResult.data;

    // Sanitize all inputs for safe HTML interpolation
    const sanitizedNombre = escapeHtml(nombre);
    const sanitizedEmail = escapeHtml(email);
    const sanitizedTelefono = escapeHtml(telefono);
    const sanitizedEmpresa = escapeHtml(empresa);

    // Log the request for audit purposes (no sensitive data in production)
    console.log(`Audit request received from IP: ${clientIP}, empresa: ${sanitizedEmpresa}`);

    // Send notification email to admin
    const emailResponse = await resend.emails.send({
      from: "KAI Auditorías <onboarding@resend.dev>",
      to: ["marchurtadooo@gmail.com"],
      subject: `Nueva Solicitud de Auditoría - ${sanitizedEmpresa}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #d4af37; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">
            Nueva Solicitud de Auditoría
          </h1>
          
          <div style="background: #1a1a1a; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <h2 style="color: #ffffff; margin-top: 0;">Datos del Cliente</h2>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Nombre:</strong> ${sanitizedNombre}
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Email:</strong> 
              <a href="mailto:${sanitizedEmail}" style="color: #ffffff;">${sanitizedEmail}</a>
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Teléfono:</strong> 
              <a href="tel:${sanitizedTelefono}" style="color: #ffffff;">${sanitizedTelefono}</a>
            </p>
            
            <p style="color: #cccccc; margin: 10px 0;">
              <strong style="color: #d4af37;">Empresa:</strong> ${sanitizedEmpresa}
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
    console.error("Error in send-audit-request function:", error);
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
