import { question, exit } from "../utils/readline.js";
import { displayHeader } from "../utils/display.js";
import { category } from "./category.js";
import { cart } from "./cart.js";
import { history } from "./history.js";

export const main = async function (firstTime = true) {
  // option
  const option = {
    1: "Browse Menu & Order",
    2: "View Shopping Cart",
    3: "Transaction History",
    4: "Exit",
  };

  // Header
  displayHeader("Main Menu", 31);

  // Table Content
  console.table(option);
  console.log();

  // Selection
  if (!firstTime) {
    console.error("Please enter a valid number code.");
  }
  const selected = await question(`What would you like to do today? : `);

  // Decision
  switch (selected.toLowerCase().trim()) {
    case "1":
      return category(true);
    case "2":
      return cart(true);
    case "3":
      return history(true);
    case "4":
      return exit();
    default:
      return main(false);
  }
};
