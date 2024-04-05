const axios = require("axios");
const fs = require("fs");

async function loginUser(username, password) {
  const data = JSON.stringify({
    username,
    password,
  });

  const config = {
    method: "post",
    url: "http://localhost:3000/auth/login",
    headers: {
      "Content-Type": "application/json",
    },
    data,
  };

  try {
    // Make API request to log in
    const response = await axios.request(config);

    if (response.status === 200) {
      const newJwtToken = response.data.token;
      process.env.JWT = newJwtToken;
      updateJwtTokenInEnvFile(newJwtToken);
      console.log("Logged in");
      return true;
    }
  } catch (error) {
    if (
      error.response?.data?.message.includes("Invalid credentials") ||
      error.response?.status === 401
    ) {
      return false; // Login failed
    }
  }
}

function updateJwtTokenInEnvFile(newJwtToken) {
  const envFilePath = ".env";
  const envFileContents = fs.readFileSync(envFilePath, "utf8");

  const updatedEnvFileContents = envFileContents.replace(
    /^JWT=.*$/m,
    `JWT=${newJwtToken}`
  );

  fs.writeFileSync(envFilePath, updatedEnvFileContents, "utf8");
}

const ping = async()=>{
  // Ping the server to see if it's operating or not
  return false
}

module.exports = { loginUser, ping };