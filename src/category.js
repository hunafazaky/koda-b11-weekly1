import { displayHeader } from "../utils/display.js";
import { question, exit } from "../utils/readline.js";
import { main } from "./main.js";
import { order } from "./order.js";
import { cart } from "./cart.js";
import { validator } from "../utils/validator.js";
import { menu, itemCart } from "../store/data.js";

export const category = async function (firstTime = true) {
  // Header
  displayHeader("Browse Menu & Order", 24);

  // Table Content
  const formattedMenu = {};
  Object.keys(menu).forEach((item, index) => {
    formattedMenu[index + 1] = item;
    return;
  });
  console.table(formattedMenu);
  if (itemCart.length > 0) {
    console.log("  x = Exit  z = Main Menu  c = Go to Cart");
    console.log();
  } else {
    console.log("  x = Exit  z = Main Menu");
    console.log();
  }

  // Selection
  if (!firstTime) {
    console.error("Please enter a valid number code.");
  }
  const limit = Object.keys(formattedMenu).length;
  const selected = await question(`What menu would you like to see? : `);

  if (itemCart.length > 0 && selected.toLowerCase().trim() === "c") {
    return cart(true);
  }

  // Exit
  if (selected.toLowerCase().trim() === "x") {
    return exit();
  }
  if (selected.toLowerCase().trim() === "z") {
    return main(true);
  }

  // Validation
  return validator({ limit, selected: selected.trim() }, category).then(
    (success) => {
      if (success) {
        // Execution
        const selectedMenuType = formattedMenu[Number(selected.trim())];
        return order(true, selectedMenuType);
      }
      return;
    },
  );
};
