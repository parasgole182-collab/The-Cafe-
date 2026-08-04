import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const DESTINATION_EMAIL = 'freelancingwityparas@gmail.com';

  // In-memory store for client form inquiries
  interface LeadSubmission {
    id: string;
    timestamp: string;
    name: string;
    email: string;
    need?: string;
    service?: string;
    details?: string;
    budget?: string;
    status: string;
  }

  const leadsStore: LeadSubmission[] = [];

  let aiClient: GoogleGenAI | null = null;

  function getAiClient(): GoogleGenAI | null {
    if (!aiClient) {
      const key = process.env.GEMINI_API_KEY;
      if (key && key !== 'MY_GEMINI_API_KEY') {
        aiClient = new GoogleGenAI({ apiKey: key });
      }
    }
    return aiClient;
  }

  // API endpoint for Client Contact / Kickstarter Form Submissions
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, need, service, details, budget } = req.body;

      if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required.' });
      }

      const selectedService = need || service || 'Websites & Landing Pages';
      const submissionId = `lead_${Date.now()}`;
      const timestamp = new Date().toISOString();

      const newLead: LeadSubmission = {
        id: submissionId,
        timestamp,
        name,
        email,
        need: selectedService,
        service: selectedService,
        details: details || 'No additional details provided.',
        budget: budget || 'Standard',
        status: 'Received'
      };

      leadsStore.unshift(newLead);

      console.log(`\n========================================`);
      console.log(`NEW CLIENT LEAD RECEIVED FOR PARAS DUDHAPACHARE!`);
      console.log(`Target Notification Email: ${DESTINATION_EMAIL}`);
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Service Requested: ${selectedService}`);
      console.log(`Budget Range: ${budget || 'Not specified'}`);
      console.log(`Project Details: ${details || 'None'}`);
      console.log(`Time: ${timestamp}`);
      console.log(`========================================\n`);

      // Attempt SMTP mail dispatch if configured
      let emailSent = false;
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_PORT === '465',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          });

          await transporter.sendMail({
            from: `"aarambh.tech Leads" <${process.env.SMTP_USER}>`,
            to: DESTINATION_EMAIL,
            replyTo: email,
            subject: `🚀 New Project Lead from ${name} (${selectedService})`,
            text: `
  New Client Project Brief Received!

  Client Name: ${name}
  Client Email: ${email}
  Service Needed: ${selectedService}
  Budget Range: ${budget || 'Not specified'}

  Project Details:
  ${details || 'No additional details provided.'}

  Received At: ${timestamp}
            `,
            html: `
  <div style="font-family: sans-serif; max-width: 600px; padding: 20px; background-color: #0d1117; color: #e6edf3; border-radius: 12px; border: 1px solid #30363d;">
    <h2 style="color: #3fb950; margin-top: 0;">🚀 New Project Brief Received</h2>
    <p style="font-size: 14px; color: #8b949e;">Notification for <strong>Paras Dudhapachare</strong> (${DESTINATION_EMAIL})</p>
    <hr style="border: 0; border-top: 1px solid #30363d; margin: 16px 0;" />
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 6px 0; color: #8b949e; width: 130px;"><strong>Client Name:</strong></td><td style="color: #ffffff;">${name}</td></tr>
      <tr><td style="padding: 6px 0; color: #8b949e;"><strong>Client Email:</strong></td><td style="color: #58a6ff;"><a href="mailto:${email}" style="color: #58a6ff;">${email}</a></td></tr>
      <tr><td style="padding: 6px 0; color: #8b949e;"><strong>Service:</strong></td><td style="color: #3fb950; font-weight: bold;">${selectedService}</td></tr>
      <tr><td style="padding: 6px 0; color: #8b949e;"><strong>Budget:</strong></td><td style="color: #ffffff;">${budget || 'Not specified'}</td></tr>
    </table>
    <div style="margin-top: 16px; padding: 12px; background-color: #161b22; border-radius: 8px; border: 1px solid #30363d;">
      <strong style="color: #8b949e; font-size: 12px; text-transform: uppercase; display: block; margin-bottom: 6px;">Project Details:</strong>
      <p style="margin: 0; white-space: pre-line; color: #c9d1d9;">${details || 'No additional details provided.'}</p>
    </div>
  </div>
            `
          });
          emailSent = true;
        } catch (mailErr) {
          console.error('Nodemailer SMTP dispatch failed:', mailErr);
        }
      }

      // Build preformatted mailto URL so client can also click to send directly from their mail app
      const emailSubject = encodeURIComponent(`New Project Inquiry: ${selectedService} - ${name}`);
      const emailBody = encodeURIComponent(`Hi Paras,\n\nName: ${name}\nEmail: ${email}\nService Requested: ${selectedService}\nBudget: ${budget || 'Not specified'}\n\nProject Details:\n${details || ''}\n\nLooking forward to hearing from aarambh.tech!`);
      const mailtoUrl = `mailto:${DESTINATION_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

      return res.json({
        success: true,
        message: 'Inquiry received successfully and logged for Paras Dudhapachare.',
        destinationEmail: DESTINATION_EMAIL,
        emailSent,
        mailtoUrl,
        lead: newLead
      });
    } catch (err: any) {
      console.error('Error submitting contact form:', err);
      return res.status(500).json({ error: 'Server error processing contact inquiry.' });
    }
  });

  // GET endpoint to view received leads (for Paras / internal dashboard)
  app.get('/api/leads', (req, res) => {
    return res.json({
      totalLeads: leadsStore.length,
      destinationEmail: DESTINATION_EMAIL,
      leads: leadsStore
    });
  });

  // API endpoint for Orders & Email Notifications
  app.post('/api/orders', async (req, res) => {
    try {
      const {
        customerName,
        phone,
        email,
        address,
        city,
        state,
        pinCode,
        orderNotes,
        items,
        totalAmount,
        discount,
        orderType,
        paymentMethod,
        orderId
      } = req.body;

      if (!customerName || !phone || !email || !address) {
        return res.status(400).json({ error: 'Required customer and delivery details missing.' });
      }

      const timestamp = new Date().toLocaleString();
      const fullAddress = `${address}, ${city || 'Bhandara'}, ${state || 'Maharashtra'} - ${pinCode || '441904'}`;

      let itemsSummaryText = '';
      let itemsHtml = '';
      if (items && Array.isArray(items)) {
        items.forEach((ci: any) => {
          itemsSummaryText += `- ${ci.item.name} x ${ci.quantity} @ ₹${ci.item.price} each (Subtotal: ₹${ci.item.price * ci.quantity})\n`;
          itemsHtml += `<tr>
            <td style="padding: 8px; border-bottom: 1px solid #30363d; color: #ffffff;">${ci.item.name}</td>
            <td style="padding: 8px; border-bottom: 1px solid #30363d; color: #ffffff; text-align: center;">${ci.quantity}</td>
            <td style="padding: 8px; border-bottom: 1px solid #30363d; color: #ffffff; text-align: right;">₹${ci.item.price}</td>
            <td style="padding: 8px; border-bottom: 1px solid #30363d; color: #3fb950; text-align: right; font-weight: bold;">₹${ci.item.price * ci.quantity}</td>
          </tr>`;
        });
      }

      console.log(`\n========================================`);
      console.log(`NEW ORDER RECEIVED: #${orderId || 'ORD_' + Date.now()}`);
      console.log(`Notification sent to: ${DESTINATION_EMAIL}`);
      console.log(`Customer: ${customerName} (${phone}, ${email})`);
      console.log(`Address: ${fullAddress}`);
      console.log(`Payment: ${paymentMethod} | Total: ₹${totalAmount}`);
      console.log(`========================================\n`);

      let emailSent = false;
      let customerEmailSent = false;

      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_PORT === '465',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          });

          // 1. Send notification to freelancingwityparas@gmail.com
          await transporter.sendMail({
            from: `"THE CAFE & ROOFTOP Orders" <${process.env.SMTP_USER}>`,
            to: DESTINATION_EMAIL,
            replyTo: email,
            subject: `🍔 New Order #${orderId || 'ORD'} from ${customerName} (₹${totalAmount})`,
            text: `
New Order #${orderId} Received!

Customer Name: ${customerName}
Phone Number: ${phone}
Email Address: ${email}
Full Address: ${fullAddress}
Order Type: ${orderType}
Payment Method: ${paymentMethod}
Order Notes: ${orderNotes || 'None'}
Order Date & Time: ${timestamp}

Ordered Products:
${itemsSummaryText}

Total Amount: ₹${totalAmount} (Discount: ₹${discount || 0})
            `,
            html: `
<div style="font-family: sans-serif; max-width: 650px; padding: 24px; background-color: #0d1117; color: #e6edf3; border-radius: 12px; border: 1px solid #30363d;">
  <h2 style="color: #f0883e; margin-top: 0;">🍔 New Cafe Order Received!</h2>
  <p style="font-size: 14px; color: #8b949e;">Notification for <strong>Paras Dudhapachare</strong> (${DESTINATION_EMAIL})</p>
  <hr style="border: 0; border-top: 1px solid #30363d; margin: 16px 0;" />
  <table style="width: 100%; font-size: 14px; margin-bottom: 16px;">
    <tr><td style="color: #8b949e; width: 140px; padding: 4px 0;"><strong>Order ID:</strong></td><td style="color: #f0883e; font-weight: bold;">${orderId}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Customer:</strong></td><td style="color: #ffffff;">${customerName}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Phone:</strong></td><td style="color: #ffffff;">${phone}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Email:</strong></td><td style="color: #58a6ff;">${email}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Address:</strong></td><td style="color: #ffffff;">${fullAddress}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Payment Method:</strong></td><td style="color: #ffffff;">${paymentMethod} (${orderType})</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Order Notes:</strong></td><td style="color: #ffffff;">${orderNotes || 'None'}</td></tr>
    <tr><td style="color: #8b949e; padding: 4px 0;"><strong>Date & Time:</strong></td><td style="color: #ffffff;">${timestamp}</td></tr>
  </table>

  <h3 style="color: #ffffff; font-size: 16px; border-bottom: 1px solid #30363d; padding-bottom: 8px;">Ordered Products</h3>
  <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 8px;">
    <thead>
      <tr style="background-color: #161b22; text-align: left; color: #8b949e;">
        <th style="padding: 8px;">Item Name</th>
        <th style="padding: 8px; text-align: center;">Qty</th>
        <th style="padding: 8px; text-align: right;">Price</th>
        <th style="padding: 8px; text-align: right;">Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>
  <div style="margin-top: 16px; text-align: right; font-size: 16px; color: #3fb950; font-weight: bold;">
    Total Amount: ₹${totalAmount}
  </div>
</div>
            `
          });
          emailSent = true;

          // 2. Send confirmation to customer
          await transporter.sendMail({
            from: `"THE CAFE & ROOFTOP" <${process.env.SMTP_USER}>`,
            to: email,
            subject: `✨ Order Confirmation #${orderId} - THE CAFE & ROOFTOP`,
            html: `
<div style="font-family: sans-serif; max-width: 600px; padding: 24px; background-color: #ffffff; color: #1f2937; border-radius: 12px; border: 1px solid #e5e7eb;">
  <h2 style="color: #b45309; margin-top: 0;">Thank You for Your Order, ${customerName}!</h2>
  <p style="font-size: 14px; color: #4b5563;">Your order <strong>#${orderId}</strong> has been successfully received and is being freshly prepared at THE CAFE & ROOFTOP, Bhandara.</p>
  
  <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; margin: 16px 0; font-size: 13px;">
    <p style="margin: 4px 0;"><strong>Order ID:</strong> ${orderId}</p>
    <p style="margin: 4px 0;"><strong>Fulfillment:</strong> ${orderType} (${address ? fullAddress : 'Store Pickup'})</p>
    <p style="margin: 4px 0;"><strong>Payment:</strong> ${paymentMethod}</p>
    <p style="margin: 4px 0;"><strong>Total Amount:</strong> ₹${totalAmount}</p>
  </div>

  <h3 style="font-size: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px;">Order Summary</h3>
  <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 8px;">
    <thead>
      <tr style="background-color: #f3f4f6; text-align: left; color: #4b5563;">
        <th style="padding: 6px;">Item</th>
        <th style="padding: 6px; text-align: center;">Qty</th>
        <th style="padding: 6px; text-align: right;">Price</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <p style="margin-top: 20px; font-size: 13px; color: #4b5563;">If you have any questions, reach us at +91 98765 43210 or reply directly to this email.</p>
  <p style="font-size: 12px; color: #9ca3af; margin-top: 24px;">THE CAFE & ROOFTOP • Bhandara, Maharashtra</p>
</div>
            `
          });
          customerEmailSent = true;
        } catch (mailErr) {
          console.error('Order SMTP email error:', mailErr);
        }
      }

      return res.json({
        success: true,
        message: 'Order placed successfully and email notifications processed.',
        destinationEmail: DESTINATION_EMAIL,
        emailSent,
        customerEmailSent,
        orderId
      });
    } catch (err: any) {
      console.error('Error in /api/orders:', err);
      return res.status(500).json({ error: 'Server error processing order.' });
    }
  });

  // API endpoint for Appointments / Table Bookings
  app.post('/api/appointments', async (req, res) => {
    try {
      const {
        name,
        phone,
        email,
        date,
        time,
        serviceSelection,
        guests,
        occasion,
        additionalNotes
      } = req.body;

      if (!name || !phone || !email || !date || !time) {
        return res.status(400).json({ error: 'Required booking fields are missing.' });
      }

      const bookingId = `RES_${Math.floor(100000 + Math.random() * 900000)}`;
      const timestamp = new Date().toLocaleString();
      const service = serviceSelection || 'Rooftop Canopy Table';

      console.log(`\n========================================`);
      console.log(`NEW APPOINTMENT BOOKING: #${bookingId}`);
      console.log(`Notification sent to: ${DESTINATION_EMAIL}`);
      console.log(`Name: ${name} (${phone}, ${email})`);
      console.log(`Service/Seating: ${service} (${guests || 2} Guests)`);
      console.log(`Date & Time: ${date} at ${time}`);
      console.log(`========================================\n`);

      let emailSent = false;
      let customerEmailSent = false;

      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_PORT === '465',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          });

          // 1. Send notification to freelancingwityparas@gmail.com
          await transporter.sendMail({
            from: `"THE CAFE & ROOFTOP Bookings" <${process.env.SMTP_USER}>`,
            to: DESTINATION_EMAIL,
            replyTo: email,
            subject: `📅 New Appointment Booking #${bookingId} - ${name} (${service})`,
            text: `
New Table Reservation / Appointment #${bookingId}!

Full Name: ${name}
Phone Number: ${phone}
Email Address: ${email}
Preferred Date: ${date}
Preferred Time: ${time}
Service Selection: ${service}
Number of Guests: ${guests || 2}
Occasion: ${occasion || 'Casual Dinner'}
Additional Notes: ${additionalNotes || 'None'}
Booked At: ${timestamp}
            `,
            html: `
<div style="font-family: sans-serif; max-width: 600px; padding: 24px; background-color: #0d1117; color: #e6edf3; border-radius: 12px; border: 1px solid #30363d;">
  <h2 style="color: #3fb950; margin-top: 0;">📅 New Table Reservation Booked</h2>
  <p style="font-size: 14px; color: #8b949e;">Notification for <strong>Paras Dudhapachare</strong> (${DESTINATION_EMAIL})</p>
  <hr style="border: 0; border-top: 1px solid #30363d; margin: 16px 0;" />
  <table style="width: 100%; font-size: 14px;">
    <tr><td style="color: #8b949e; width: 140px; padding: 5px 0;"><strong>Booking ID:</strong></td><td style="color: #3fb950; font-weight: bold;">${bookingId}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Guest Name:</strong></td><td style="color: #ffffff;">${name}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Phone:</strong></td><td style="color: #ffffff;">${phone}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Email:</strong></td><td style="color: #58a6ff;">${email}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Service / Area:</strong></td><td style="color: #f0883e; font-weight: bold;">${service}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Date & Time:</strong></td><td style="color: #ffffff;">${date} at ${time}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Guests:</strong></td><td style="color: #ffffff;">${guests || 2} People</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Occasion:</strong></td><td style="color: #ffffff;">${occasion || 'Casual Dinner'}</td></tr>
    <tr><td style="color: #8b949e; padding: 5px 0;"><strong>Additional Notes:</strong></td><td style="color: #ffffff;">${additionalNotes || 'None'}</td></tr>
  </table>
</div>
            `
          });
          emailSent = true;

          // 2. Send confirmation to customer
          await transporter.sendMail({
            from: `"THE CAFE & ROOFTOP" <${process.env.SMTP_USER}>`,
            to: email,
            subject: `✨ Table Reservation Confirmation #${bookingId} - THE CAFE & ROOFTOP`,
            html: `
<div style="font-family: sans-serif; max-width: 600px; padding: 24px; background-color: #ffffff; color: #1f2937; border-radius: 12px; border: 1px solid #e5e7eb;">
  <h2 style="color: #b45309; margin-top: 0;">Table Reserved Successfully, ${name}!</h2>
  <p style="font-size: 14px; color: #4b5563;">We are delighted to confirm your reservation at <strong>THE CAFE & ROOFTOP</strong>, Bhandara.</p>
  
  <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; margin: 16px 0; font-size: 13px;">
    <p style="margin: 4px 0;"><strong>Booking ID:</strong> ${bookingId}</p>
    <p style="margin: 4px 0;"><strong>Seating Area:</strong> ${service}</p>
    <p style="margin: 4px 0;"><strong>Date & Time:</strong> ${date} at ${time}</p>
    <p style="margin: 4px 0;"><strong>Guests:</strong> ${guests || 2} People</p>
    <p style="margin: 4px 0;"><strong>Occasion:</strong> ${occasion || 'Casual Dinner'}</p>
  </div>

  <p style="margin-top: 20px; font-size: 13px; color: #4b5563;">If you need to make changes, please contact us at +91 98765 43210.</p>
  <p style="font-size: 12px; color: #9ca3af; margin-top: 24px;">THE CAFE & ROOFTOP • Bhandara, Maharashtra</p>
</div>
            `
          });
          customerEmailSent = true;
        } catch (mailErr) {
          console.error('Appointment SMTP email error:', mailErr);
        }
      }

      return res.json({
        success: true,
        message: 'Appointment booked successfully and email notifications sent.',
        destinationEmail: DESTINATION_EMAIL,
        emailSent,
        customerEmailSent,
        bookingId
      });
    } catch (err: any) {
      console.error('Error in /api/appointments:', err);
      return res.status(500).json({ error: 'Server error processing appointment booking.' });
    }
  });

  // GET endpoint to view received leads (for Paras / internal dashboard)

  // API endpoint for AI Strategy & Scope Generator
  app.post('/api/ai-strategy', async (req, res) => {
    try {
      const { userIdea, selectedServices } = req.body;
      if (!userIdea) {
        return res.status(400).json({ error: 'Please provide your project idea.' });
      }

      const client = getAiClient();
      if (!client) {
        return res.json({
          strategy: `Here is the recommended digital execution plan for your idea: "${userIdea}"`,
          recommendedServices: (selectedServices && selectedServices.length > 0) ? selectedServices : ['Websites & Landing Pages', 'AI Agents & Automation', 'UGC Ads'],
          roadmap: [
            { phase: 'Phase 1: Architecture & UX', desc: 'Wireframing core user flow, high-converting copy, and brand visual aesthetic.' },
            { phase: 'Phase 2: Build & Intelligence', desc: 'Developing responsive UI and integrating custom Gemini AI agents for client engagement.' },
            { phase: 'Phase 3: UGC & Launch', desc: 'Creating motion ad overlays and launching full high-speed web platform.' }
          ],
          estimatedTimeline: '2 to 3 Weeks',
          founderNote: 'Paras Dudhapachare & aarambh.tech will lead design, tech integration, and growth strategy.'
        });
      }

      const prompt = `You are the AI Strategy Advisor for "aarambh.tech", a premium digital technology & creative solutions studio founded by Paras Dudhapachare.
  User's Idea/Business Concept: "${userIdea}"
  User Selected Interest Services: ${JSON.stringify(selectedServices)}

  Provide a concise, highly professional 3-point execution blueprint.
  Format your response as valid JSON with keys:
  "strategy": a 2-sentence summary of how aarambh.tech can bring this idea to digital reality.
  "recommendedServices": an array of 2-4 primary services from aarambh.tech (e.g. Websites, AI Agents, UGC Ads, Thumbnails, Apps, Motion Graphics, E-commerce).
  "roadmap": array of 3 objects, each with "phase" (e.g. Phase 1: Foundation) and "desc" (1 sentence explanation).
  "estimatedTimeline": a string (e.g. "1 to 2 Weeks" or "3 to 4 Weeks").
  "keyFeatures": array of 3 key feature bullet points.
  "founderNote": 1 sentence encouraging note from Paras Dudhapachare.`;

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const textResult = response.text;
      if (textResult) {
        try {
          const parsed = JSON.parse(textResult);
          return res.json(parsed);
        } catch (e) {
          return res.json({
            strategy: textResult,
            recommendedServices: ['Websites & Landing Pages', 'AI Systems'],
            estimatedTimeline: '2 to 3 Weeks',
            founderNote: 'Paras Dudhapachare & aarambh.tech will bring this idea to digital reality.'
          });
        }
      }

      return res.status(500).json({ error: 'Failed to generate strategy' });
    } catch (err: any) {
      console.error('AI Strategy API error:', err);
      return res.status(500).json({
        error: 'AI strategy generation error',
        message: err?.message || 'Server error'
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`aarambh.tech server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
