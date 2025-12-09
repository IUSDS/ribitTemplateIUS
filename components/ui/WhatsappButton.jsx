"use client";
import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";

/**
 * WhatsappButton component.
 * A floating button that opens a WhatsApp chat with a pre-filled message.
 */
export default function WhatsappButton() {
  return (
    <div
      onClick={() => {
        const message = "Hi";
        const phone = "18337422628"; // No "+" or dashes
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(
          message
        )}`;
        window.open(url, "_blank");
      }}
      className="animate-bounce hover:cursor-pointer hover:bg-[#3EAE40]/30 duration-300 rounded-full fixed z-[9999] sm:bottom-6 bottom-5 right-5 sm:right-8"
    >
      <IoLogoWhatsapp className="text-green-500 hover:text-green-600 hover:cursor-pointer duration-300" size={42} />
    </div>
  );
}