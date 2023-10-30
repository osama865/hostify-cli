const axios = require("axios");

async function loginUser(username, password) {
  let data = JSON.stringify({
    username:username,
    password:password,
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "http://localhost:3000/auth/login",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };
  try {
    console.log("Logging in...");
    // Make API request to log in
    const response = await axios.request(config);
    console.log(JSON.stringify(response.data));
    // Assuming the server responds with a success status
    if (response.status === 200) {
      return true; // Login successful
    } else {
      return false; // Login failed
    }
  } catch (error) {
    console.log(error);
    return false; // Login failed
  }
}

module.exports = { loginUser };
