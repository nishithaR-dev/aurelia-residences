
import { Elysia } from "elysia";
import cors from "@elysiajs/cors";
import nodemailer from "nodemailer";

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

    // Validate required fields
    if (!name || !email || !phone || !date || !message) {
      set.status = 400;
      return {
        success: false,
        message: "Please fill in all fields.",
      };
    }

    // Validate email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      set.status = 400;
      return {
        success: false,
        message: "Please enter a valid email address.",
      };
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_PASSWORD;
    const receiverEmail = process.env.RECEIVER_EMAIL;

    if (!smtpUser || !smtpPassword || !receiverEmail) {
      set.status = 500;
      return {
        success: false,
        message: "Email service is not configured yet.",
      };
    }

    try {
      // Gmail SMTP connection
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        connectionTimeout: 30000,
        greetingTimeout: 30000,
        socketTimeout: 60000,
        auth: {
          user: smtpUser,
          pass: smtpPassword,
        },
      });

      // Send booking notification to Aurelia team
      await transporter.sendMail({
        from: smtpUser,
        to: receiverEmail,
        replyTo: email,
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
      });

      // Send confirmation email to customer
      await transporter.sendMail({
        from: smtpUser,
        to: email,
        subject: "Your Visit Request - Aurelia Residences",
        text: `
Dear ${name},

Thank you for your interest in Aurelia Residences!

We have successfully received your private visit request.

Your booking details:

Name: ${name}
Preferred Visit Date: ${date}
Phone: ${phone}

Our team will contact you soon to confirm your visit.

Thank you,
Aurelia Residences Team
        `,
      });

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
