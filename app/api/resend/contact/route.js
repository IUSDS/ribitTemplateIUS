import { Resend } from "resend";
import React from "react";
import EmailTemplateContact from "@/components/emailTemplate/EmailTemplateContact";

/**
 * POST handler for the contact form API.
 * Receives contact form data and sends an email using Resend.
 *
 * @param {Request} req - The request object containing form data.
 * @param {Response} res - The response object.
 * @returns {Response} JSON response indicating success or failure.
 */
export async function POST(req, res) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const { userEmail, name, subject, message } = await req.json();

  const { data, error } = await resend.emails.send({
    from: "Customer Message <sales@ribitboats.com>",
    to: process.env.OWNER_EMAIL_CONTACT,
    subject: subject,
    react: (
      <EmailTemplateContact
        userEmail={userEmail}
        userName={name}
        message={message}
        subject={subject}
      />
    ),
  });

  if (error) {
    return new Response(
      JSON.stringify({ message: "some error occured, error is", error: error })
    );
  }
  return new Response(JSON.stringify({ message: "success", data: data }));
}
