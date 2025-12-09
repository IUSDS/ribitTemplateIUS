import { Resend } from "resend";
import React from "react";
import EmailTemplateWarranty from "@/components/emailTemplate/EmailTemplateWarranty";

/**
 * POST handler for the warranty registration API.
 * Receives warranty form data and sends an email using Resend.
 *
 * @param {Request} req - The request object containing warranty data.
 * @param {Response} res - The response object.
 * @returns {Response} JSON response indicating success or failure.
 */
export async function POST(req, res) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const {
    firstName,
    lastName,
    phoneNo,
    street,
    address,
    city,
    stateVal,
    zip,
    boatSize,
    hullId,
    engine1Serial,
    engine2Serial,
    purchaseDate,
  } = await req.json();

  const { data, error } = await resend.emails.send({
    from: "Warranty <sales@ribitboats.com>",
    to: process.env.OWNER_EMAIL_WARRANTY,
    subject: "Warranty",
    react: (
      <EmailTemplateWarranty
        firstName={firstName}
        lastName={lastName}
        phoneNo={phoneNo}
        street={street}
        address={address}
        city={city}
        stateVal={stateVal}
        zip={zip}
        boatSize={boatSize}
        hullId={hullId}
        engine1Serial={engine1Serial}
        engine2Serial={engine2Serial}
        purchaseDate={purchaseDate}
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
