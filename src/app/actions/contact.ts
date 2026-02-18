"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";

// Zod schema for server-side validation
const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

// Simple in-memory rate limiting (Note: In production, use Redis or a DB)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_EMAILS_PER_WINDOW = 3;

/**
 * Checks if the request should be rate-limited
 */
function isRateLimited(ip: string) {
    const now = Date.now();
    const userData = rateLimitMap.get(ip) || { count: 0, lastReset: now };

    if (now - userData.lastReset > RATE_LIMIT_WINDOW) {
        userData.count = 1;
        userData.lastReset = now;
        rateLimitMap.set(ip, userData);
        return false;
    }

    if (userData.count >= MAX_EMAILS_PER_WINDOW) {
        return true;
    }

    userData.count += 1;
    rateLimitMap.set(ip, userData);
    return false;
}

export async function sendEmail(_prevState: any, formData: FormData) {
    // 1. Honeypot check
    const honeypot = formData.get("hp_field") as string;
    if (honeypot) {
        return { success: false, error: "Spam detected." };
    }

    // 2. Rate limiting
    const headerList = await headers();
    const ip = headerList.get("x-forwarded-for") || "unknown";
    if (isRateLimited(ip)) {
        return {
            success: false,
            error: "Too many messages. Please try again in an hour."
        };
    }

    // 3. Validation
    const validatedFields = contactSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            error: validatedFields.error.flatten().fieldErrors
        };
    }

    const { name, email, message } = validatedFields.data;

    // 4. Send Email using Resend
    const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy");

    try {
        // Send to admin
        await resend.emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: process.env.CONTACT_RECIPIENT_EMAIL || 'abd@example.com',
            subject: `New Project Inquiry from ${name}`,
            replyTo: email,
            html: `
        <h2>New Message from ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
        });

        // Send confirmation to user
        await resend.emails.send({
            from: 'Abd <onboarding@resend.dev>',
            to: email,
            subject: `Thank you for reaching out!`,
            html: `
        <h2>Hello ${name},</h2>
        <p>I've received your message and I'm excited to learn more about your project.</p>
        <p>I'll review the details and get back to you within 24 hours.</p>
        <br/>
        <p>Best regards,</p>
        <p><strong>Abd</strong></p>
      `,
        });

        return { success: true };
    } catch (error) {
        console.error("Email error:", error);
        return {
            success: false,
            error: "Failed to send email. Please try again later."
        };
    }
}
