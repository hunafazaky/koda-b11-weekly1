import { displayHeader } from "../utils/display.js";
import { question, exit } from "../utils/readline.js";
import { menu } from "../store/data.js";
import { main } from "./main.js";
import { cart } from "./cart.js";
import { validator } from "../utils/validator.js";
import { itemCart, setItemCart } from "../store/data.js";
import { category } from "./category.js";

export const order = async function (firstTime = true, selectedMenuType) {
  // Header
  displayHeader(selectedMenuType, 24);

  // Table Content
  const formattedMenu = {};
  menu[selectedMenuType].forEach((item, index) => {
    formattedMenu[index + 1] = item;
    return;
  });
  console.table(formattedMenu);
  console.log("  x = Exit  z = Main Menu");
  console.log();

  // Selection
  if (!firstTime) {
    console.error("Please enter a valid number code.");
  }
  const limit = Object.keys(formattedMenu).length;
  const selected = await question(`Do you want to order something? : `);

  // Exit
  if (selected.toLowerCase().trim() === "x") {
    return exit();
  }
  if (selected.toLowerCase().trim() === "z") {
    return main(true);
  }

  // Validation
  const success = await validator(
    { limit, selected: selected.trim(), param: selectedMenuType },
    order,
  );

  // Exec
  if (success) {
    let wrongNumber = false;
    let amount;
    do {
      if (wrongNumber === true) {
        console.log();
        console.error("Please enter a valid number.");
      }
      amount = Number(await question(`Please enter the number of portions : `));
      if (!isNaN(amount) && Number.isInteger(amount) && amount > 0) {
        wrongNumber = false;
      } else {
        wrongNumber = true;
      }
    } while (wrongNumber);

    const item = formattedMenu[Number(selected.trim())];
    const indexOfExistedMenu = itemCart.findIndex(
      (element) => element.name === item.name,
    );
    if (indexOfExistedMenu === -1) {
      setItemCart(item, amount);
    } else {
      itemCart[indexOfExistedMenu].amount += amount;
    }
    displayHeader("Shopping Cart Updated!", 24);
    console.log();

    let wrongInput = false;
    do {
      if (wrongInput === true) {
        console.log();
        console.error("Please enter a valid code.");
      }

      const toTheCart = await question(
        `Do you want to order more items? (y/n) : `,
      );
      switch (toTheCart.toLowerCase().trim()) {
        case "y":
          return category(true);
        case "n":
          return cart(true);
        default:
          wrongInput = true;
          break;
      }
    } while (wrongInput);
  }
  return;
};
