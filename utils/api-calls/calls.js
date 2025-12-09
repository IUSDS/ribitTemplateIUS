// export async function sendContactEmail(user) {
//   try {
//     const response = await fetch(`/api/email/contact`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(user),
//     });
//     const data = response.json();
//     return data;
//   } catch (error) {
//     return error;
//   }
// }

/**
 * Sends a contact email using the Resend API.
 * 
 * @param {Object} user - The user object containing contact details.
 * @returns {Promise<Object>} The response data from the API.
 */
export async function sendContactEmailResend(user) {
  try {
    const response = await fetch(`/api/resend/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const data = response.json();

    return data;
  } catch (error) {
    return error;
  }
}

/**
 * Sends a product registration email using the Resend API.
 * 
 * @param {Object} data - The product registration data.
 * @returns {Promise<Object>} The response data from the API.
 */
export async function sendRegisterProductEmailResend(data) {

  try {
    const response = await fetch(`/api/resend/registerProduct`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const res = response.json();

    return res;
  } catch (error) {
    return error;
  }
}

/**
 * Sends a warranty claim email using the Resend API.
 * 
 * @param {Object} data - The warranty claim data.
 * @returns {Promise<Object>} The response data from the API.
 */
export async function sendWarrantyEmailResend(data) {
  try {
    const response = await fetch(`/api/resend/warranty`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const res = response.json();

    return res;
  } catch (error) {
    return error;
  }
}
