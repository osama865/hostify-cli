const { prompt } = require("enquirer");
const { checkTokenValidity } = require("./helpers/checkToken");
const { loginUser, ping } = require("./helpers/login");

async function login() {
  const pingServer = await ping();
  const valid = await checkTokenValidity();
  if (valid) {
    return 0;
  }
  let previousAnswers = {};
  try {
    let answers = {};
    var isLoggedIn = false;
    while (isLoggedIn == false) {
      const questions = [
        {
          type: "input",
          name: "username",
          message: "Enter your username:",
        },
        {
          type: "password",
          name: "password",
          message: "Enter your password:",
        },
      ];

      answers = await prompt(questions);

      // Perform login logic using the provided username and password
      const { username, password } = answers;
      // Your login logic here
      isLoggedIn = await loginUser(username, password);
      if (isLoggedIn === true) {
        isLoggedIn = true;
      }
    }
  } catch (error) {
    console.error("Error:", error);
    previousAnswers = { username: previousAnswers.username }; // Retain the username for pre-filling
    login(); // Retry the login process
  }
}

// Simulated function to check if a value already exists
function doesValueExist(value) {
  // Replace this with your actual logic to check if the value exists
  // For example, you can query a database or check against a list of existing values
  const existingValues = ["john", "johndoe", "johndoe@example.com"];
  return existingValues.includes(value);
}

async function signup() {
  let passwordsMatch = false;
  let previousAnswers = {};

  while (!passwordsMatch) {
    try {
      const questions = [
        {
          type: "input",
          name: "name",
          message: "Enter your name:",
          initial: previousAnswers.name || "",
          validate: (value) => {
            if (doesValueExist(value)) {
              return "This name is already taken. Please enter a different name.";
            }
            return true;
          },
        },
        {
          type: "input",
          name: "username",
          message: "Choose a username:",
          initial: previousAnswers.username || "",
          validate: (value) => {
            if (doesValueExist(value)) {
              return "This username is already taken. Please enter a different username.";
            }
            return true;
          },
        },
        {
          type: "input",
          name: "email",
          message: "Enter your email address:",
          initial: previousAnswers.email || "",
          validate: (value) => {
            if (doesValueExist(value)) {
              return "This email address is already taken. Please enter a different email address.";
            }
            return true;
          },
        },
        {
          type: "password",
          name: "password",
          message: "Choose a password:",
        },
        {
          type: "password",
          name: "confirmPassword",
          message: "Re-enter your password:",
        },
      ];

      const answers = await prompt(questions);

      // Perform signup logic using the provided details
      const { name, username, email, password, confirmPassword } = answers;

      if (password !== confirmPassword) {
        console.log("Passwords do not match. Please try again.\n");
        previousAnswers = answers; // Save the answers for pre-filling the fields in the next iteration
      } else {
        console.log("Creating account...");
        // Your signup logic here

        console.log("Signup successful!");
        passwordsMatch = true;
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }
}

// Example usage:
// login();
module.exports = { login, signup };
