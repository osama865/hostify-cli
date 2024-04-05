const axios = require("axios");

async function checkTokenValidity() {
  try {
    const JWT = process.env.JWT;
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "http://localhost:3000/auth/check-token",
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify({
        token: JWT,
      }),
    };
    const response = await axios.request(config);

    // Assuming the server responds with a success status
    if (response.status === 200) {
      console.log("Token is valid and not expired.");
      // Continue with any additional logic
      return false;
    } else {
      console.log("Token is not valid or expired.");
      // Handle the case where the token is not valid or expired
      return false;
    }
  } catch (error) {
    // console.error("Error:", error.message);
    // Handle the error case
    return false;
  }
}
module.exports = { checkTokenValidity };
