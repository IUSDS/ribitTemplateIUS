import React from "react";

/**
 * EmailTemplateWarranty component.
 * Renders the HTML template for warranty registration emails.
 *
 * @param {Object} props - Component props.
 * @param {string} props.firstName - Customer's first name.
 * @param {string} props.lastName - Customer's last name.
 * @param {string} props.phoneNo - Customer's phone number.
 * @param {string} props.street - Street address.
 * @param {string} props.address - Additional address info.
 * @param {string} props.city - City.
 * @param {string} props.stateVal - State/Province.
 * @param {string} props.zip - Zip/Postal code.
 * @param {string} props.boatSize - Size of the boat.
 * @param {string} props.hullId - Hull Identification Number.
 * @param {string} props.engine1Serial - Serial number of the first engine.
 * @param {string} [props.engine2Serial] - Serial number of the second engine (optional).
 * @param {string} props.purchaseDate - Date of purchase.
 */
const EmailTemplateWarranty = ({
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
}) => {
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
                {/* Heading */}
                <h2
                    style={{
                        backgroundColor: "#0B204F",
                        color: "#ffffff",
                        padding: "10px",
                        borderRadius: "5px",
                    }}
                >
                    Warranty Registration - {firstName} {lastName}
                </h2>

                {/* Customer Info */}
                <div style={{ padding: "10px", color: "#555555", lineHeight: "1.6" }}>
                    <p>
                        <strong>Phone:</strong> {phoneNo}
                    </p>
                    <p>
                        <strong>Address:</strong> {street}, {address}, {city}, {stateVal}{" "}
                        {zip}
                    </p>
                </div>

                {/* Boat Info */}
                <div
                    style={{
                        backgroundColor: "#f9f9f9",
                        padding: "15px",
                        border: "1px solid #ddd",
                        borderRadius: "5px",
                        marginTop: "20px",
                        color: "#555555",
                        lineHeight: "1.6",
                    }}
                >
                    <p>
                        <strong>Boat Size:</strong> {boatSize}
                    </p>
                    <p>
                        <strong>Hull ID:</strong> {hullId}
                    </p>
                    <p>
                        <strong>Engine 1 Serial:</strong> {engine1Serial}
                    </p>
                    <p>
                        <strong>Engine 2 Serial:</strong>{" "}
                        {engine2Serial ? engine2Serial : "N/A"}
                    </p>
                    <p>
                        <strong>Purchase Date:</strong> {purchaseDate}
                    </p>
                </div>

                {/* Footer */}
                <div style={{ fontSize: "14px", color: "#888888", marginTop: "30px" }}>
                    <p>
                        <strong>
                            This is an automated warranty registration message. Please keep it
                            for your records.
                        </strong>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EmailTemplateWarranty;
