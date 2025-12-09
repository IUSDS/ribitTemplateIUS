import React from "react";

/**
 * EmailTemplateContact component.
 * Renders the HTML template for contact form email notifications.
 *
 * @param {Object} props - Component props.
 * @param {string} props.userEmail - Sender's email address.
 * @param {string} props.userName - Sender's name.
 * @param {string} props.subject - Email subject.
 * @param {string} props.message - Email message content.
 */
export default function EmailTemplateContact({
  userEmail,
  userName,
  subject,
  message,
}) {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "transparent",
        margin: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          margin: "30px auto",
          maxWidth: "600px",
          borderRadius: "5px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2
          style={{
            backgroundColor: "#0B204F",
            color: "#ffffff",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          New Message from {userName}
        </h2>
        <p style={{ color: "#555555", lineHeight: "1.6", padding: "10px" }}>
          <strong>Subject:</strong> {subject}
        </p>

        <div
          style={{
            backgroundColor: "#f9f9f9",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            marginTop: "20px",
          }}
        >
          <p style={{ color: "#555555", lineHeight: "1.6" }}>
            <strong>Message:</strong>
            <br />
            {message}
          </p>
        </div>

        <p style={{ color: "#555555", lineHeight: "1.6", padding: "10px" }}>
          <strong>User Email:</strong> {userEmail}
        </p>

        <div style={{ fontSize: "14px", color: "#888888", marginTop: "30px" }}>
          <p>
            <strong>
              This is an automated message. Please reply directly to the
              customer.
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}
