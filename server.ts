import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy initialization helpers
let supabaseClient: any = null;
function getSupabase() {
  if (!supabaseClient) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error("SUPABASE_URL and SUPABASE_ANON_KEY are required");
    }
    supabaseClient = createClient(url, key);
  }
  return supabaseClient;
}

let resendClient: any = null;
function getResend() {
  if (!resendClient) {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      throw new Error("RESEND_API_KEY is required");
    }
    resendClient = new Resend(key);
  }
  return resendClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Check for missing environment variables at startup
  const requiredEnv = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "RESEND_API_KEY"];
  requiredEnv.forEach(env => {
    if (!process.env[env]) {
      console.warn(`[WARNING] Missing environment variable: ${env}. Booking system may not work correctly.`);
    }
  });

  app.use(express.json());

  // API Route for Bookings
  app.post("/api/book", async (req, res) => {
    try {
      const { name, phone, treatment, date, time } = req.body;

      // 1. Validation
      if (!name || !phone || !treatment || !date || !time) {
        return res.status(400).json({ error: "All fields are required" });
      }

      if (phone.length < 10) {
        return res.status(400).json({ error: "Invalid phone number" });
      }

      // 2. Save to Supabase
      const supabase = getSupabase();
      const { data, error: dbError } = await supabase
        .from("appointments")
        .insert([{ 
          name, 
          phone, 
          service: treatment, 
          date: `${date} ${time}` 
        }]);

      if (dbError) {
        console.error("Database Error Detail:", JSON.stringify(dbError, null, 2));
        // We continue to email/whatsapp even if DB fails as per failsafe requirement
      }

      // 3. Send Email via Resend
      const clinicEmail = process.env.CLINIC_EMAIL || "tgmayank55@gmail.com";
      try {
        const resend = getResend();
        await resend.emails.send({
          from: "Doctor Appointment <onboarding@resend.dev>",
          to: clinicEmail,
          subject: "New Appointment Booking",
          html: `
            <h3>New Booking Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Service:</strong> ${treatment}</p>
            <p><strong>Date/Time:</strong> ${date} ${time}</p>
          `,
        });
      } catch (emailError) {
        console.error("Email Error:", emailError);
      }

      res.status(200).json({ success: true });
    } catch (error: any) {
      console.error("Booking Error:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
