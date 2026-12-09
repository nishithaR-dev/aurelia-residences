
import { Elysia } from "elysia";
import cors from "@elysiajs/cors";

const app = new Elysia()
  .use(
    cors({
      origin: process.env.FRONTEND_URL || "http://localhost:3000",
    })
  )
  .get("/", () => {
    return {
      message: "Aurelia Residences API is running!",
    };
  })
  .post("/api/bookings", async ({ body, set }) => {
    const { name, email, phone, date, message } = body as {
      name: string;
      email: string;
      phone: string;
      date: string;
      message: string;
    };

    if (!name || !email || !phone || !date || !message) {
      set.status = 400;
      return {
        success: false,
        message: "Please fill in all fields.",
      };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      set.status = 400;
      return {
        success: false,
        message: "Please enter a valid email address.",
      };
    }

    const apiKey = process.env.RESEND_API_KEY;
    const receiverEmail = process.env.RECEIVER_EMAIL;

    if (!apiKey || !receiverEmail) {
      set.status = 500;
      return {
        success: false,
        message: "Email service is not configured.",
      };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Aurelia Residences <onboarding@resend.dev>",
          to: [receiverEmail],
          reply_to: email,
          subject: "New Aurelia Residences Visit Booking",
          text: `
New visit enquiry

Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred Visit Date: ${date}

Message:
${message}
          `,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Resend email error:", result);
        set.status = 500;
        return {
          success: false,
          message: "Unable to send your request right now. Please try again.",
        };
      }

      return {
        success: true,
        message: "Your visit request has been sent successfully!",
      };
    } catch (error) {
      console.error("Email sending failed:", error);
      set.status = 500;
      return {
        success: false,
        message: "Unable to send your request right now. Please try again.",
      };
    }
  })
  .listen(Number(process.env.PORT) || 3001);

console.log("Aurelia backend started successfully!");
