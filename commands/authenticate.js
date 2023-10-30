const { Command } = require("commander");
const { login, signup } = require("../enquirer");
const Login = new Command("login")
  .description("login to your account")
  .action(async () => {
    await login();
  });
const Signup = new Command("signup")
  .description("Sign up for a new account")
  .action(async () => {
    await signup();
  });
module.exports = { Login, Signup };
