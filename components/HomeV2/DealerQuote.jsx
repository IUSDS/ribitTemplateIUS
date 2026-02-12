"use client";

import React, { useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { sendContactEmailResend } from "@/utils/api-calls/calls";

export default function DealerQuote({ data }) {
  const copy = data?.dealerQuote;
  const formCopy = copy?.form;
  const mapCopy = copy?.map;

  const formRef = useRef(null);
  const nameRef = useRef(null);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setStatus("idle");
    setFormState((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameRef.current?.focus(), 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");

    try {
      // Reuse existing /api/resend/contact contract
      // subject is required by the API route, so we derive a sensible one from existing copy (with fallback)
      const subject =
        formCopy?.emailSubject ||
        formCopy?.subject ||
        formCopy?.heading ||
        "Dealer Quote Request";

      // Phone is not part of the email template props, so we inject it into the message body.
      const messageBodyParts = [];

      if (formState.phone?.trim()) messageBodyParts.push(`Phone: ${formState.phone.trim()}`);
      messageBodyParts.push(formState.message?.trim() || "No message provided.");

      const payload = {
        name: formState.name,
        userEmail: formState.email, // IMPORTANT: API expects userEmail
        subject,
        message: messageBodyParts.join("\n\n"),
      };

      const res = await sendContactEmailResend(payload);

      // More robust than `res.ok` because your route returns JSON (and does not set error HTTP status codes)
      const isSuccess = Boolean(res && !res.error && (res.message === "success" || res.data));

      if (!isSuccess) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setFormState({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="bg-white relative scroll-mt-[120px]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl rounded-3xl overflow-hidden bg-white">
          {/* Left: Map */}
          <div className="relative bg-[#0B204F]/10 min-h-[400px] lg:min-h-full p-8 flex items-center justify-center overflow-hidden group">
            <div
              className="absolute inset-0 z-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center bg-no-repeat grayscale"
              aria-hidden="true"
            />

            <div className="absolute top-1/3 left-1/4 animate-bounce duration-[2000ms]" aria-hidden="true">
              <MapPin className="text-[#F41E1E] h-8 w-8 drop-shadow-lg" fill="currentColor" />
            </div>
            <div className="absolute bottom-1/3 right-1/3 animate-bounce duration-[2500ms]" aria-hidden="true">
              <MapPin className="text-[#F41E1E] h-8 w-8 drop-shadow-lg" fill="currentColor" />
            </div>
            <div className="absolute top-1/4 right-1/4 animate-bounce duration-[3000ms]" aria-hidden="true">
              <MapPin className="text-[#F41E1E] h-8 w-8 drop-shadow-lg" fill="currentColor" />
            </div>

            <div className="relative z-10">
              <button
                onClick={scrollToForm}
                className="bg-[#0B204F] hover:bg-slate-800 text-white px-6 py-3 rounded-md font-normal shadow-lg transition-transform transform group-hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#F41E1E] focus:ring-offset-2"
                type="button"
                aria-label={mapCopy?.scrollToForm}
              >
                {mapCopy?.findDealer}
              </button>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#0B204F] p-10 lg:p-16 text-white">
            <h2 className="text-3xl text-[#F41E1E] font-medium mb-2">{formCopy?.heading}</h2>
            <p className="text-gray-300 mb-8 text-sm">{formCopy?.subheading}</p>

            <form ref={formRef} id="dealer-quote-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  ref={nameRef}
                  type="text"
                  name="name"
                  placeholder={formCopy?.placeholders?.name}
                  required
                  value={formState.name}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F41E1E]"
                />
                <input
                  type="email"
                  name="email"
                  placeholder={formCopy?.placeholders?.email}
                  required
                  value={formState.email}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F41E1E]"
                />
              </div>

              <input
                type="tel"
                name="phone"
                placeholder={formCopy?.placeholders?.phone}
                value={formState.phone}
                onChange={handleChange}
                disabled={status === "loading"}
                className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F41E1E]"
              />

              <textarea
                name="message"
                placeholder={formCopy?.placeholders?.message}
                rows={4}
                value={formState.message}
                onChange={handleChange}
                disabled={status === "loading"}
                className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F41E1E] resize-none"
              />

              {/* Inline status */}
              <div aria-live="polite" className="min-h-[28px]">
                {status === "success" ? (
                  <div className="text-sm text-green-200">
                    <span className="font-semibold">{formCopy?.successTitle}.</span> {formCopy?.successMessage}
                  </div>
                ) : null}
                {status === "error" ? (
                  <div className="text-sm text-red-200">
                    <span className="font-semibold">{formCopy?.errorTitle}.</span> {formCopy?.errorMessage}
                  </div>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className={`w-full md:w-auto text-white py-3 px-8 rounded shadow-md transition-colors duration-200 mt-4 focus:outline-none focus:ring-2 focus:ring-white/70 ${
                  status === "loading"
                    ? "bg-white/30 cursor-not-allowed"
                    : "bg-[#F41E1E] hover:bg-[#F41E1E]"
                }`}
              >
                {status === "loading" ? formCopy?.sending : formCopy?.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
