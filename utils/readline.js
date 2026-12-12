import readline from "node:readline/promises";
import { displayHeader } from "./display.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = function (message) {
  return rl.question(message);
};

const exit = function () {
  setTimeout(() => {
    displayHeader("The app will be closed. See you next time~", 42);
  }, 100);
  // this.userCart = [];
  // this.userTransaction = [];
  return rl.close();
};

export { question, exit };
