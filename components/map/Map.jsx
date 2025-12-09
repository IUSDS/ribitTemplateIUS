import React from "react";

/**
 * Map component.
 * Renders a Google Maps iframe showing the company's location.
 */
export default function Map() {
  return (
    <div className="h-full w-full ">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17039.326086409266!2d-80.15247110107745!3d26.129030430905527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9012720facaf5%3A0x7602be7540bf8ebe!2sFort%20Lauderdale%2C%20FL%2C%20USA!5e0!3m2!1sen!2s!4v1754470655340!5m2!1sen!2s"
        width="100%"
        height="100%"
        loading="lazy"></iframe>
    </div>
  );
}
