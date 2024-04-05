const axios = require("axios");
const changes = async (container) => {
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: `http://localhost:3000/containers/${container}/changes`,
    headers: {},
  };
  try {
    const response = await axios.request(config);
    console.log(JSON.stringify(response.data));
  } catch (error) {
    console.log(error);
  }
};
module.exports = { changes };
