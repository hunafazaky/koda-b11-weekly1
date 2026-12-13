import { displayHeader } from "../utils/display.js";
import { question, exit } from "../utils/readline.js";
import { itemCart, itemHistory, clearItemCart } from "../store/data.js";
import { history } from "./history.js";
import { main } from "./main.js";

export const cart = async function (firstTime = true) {
  // Header
  console.log();
  console.log("Shopping Cart");
  console.log("─────────────");

  // Formatting Data
  function changeCartFormat(items) {
    let i = 0;
    const result = [];
    while (i < items.length) {
      const item = items[i];
      result.push({
        "Item Name": `${item.name} (x${item.amount})`,
        Price: item.price,
        "Sub Total": item.price * item.amount,
      });
      i++;
    }
    return result;
  }

  // Table Content
  if (itemCart.length > 0) {
    const displayCart = changeCartFormat(itemCart);
    console.table(displayCart);
    console.log("  x = Exit  z = Main Menu  y = Checkout");
    console.log();
  } else {
    console.log();
    console.log("  - No Order Yet -");
    console.log();
    console.log("  x = Exit  z = Main Menu");
    console.log();
  }

  // Selection
  if (!firstTime) {
    console.error("Please enter a valid number code.");
  }
  const selected = await question(`Select: `);

  // Decision
  switch (selected.toLowerCase().trim()) {
    case "y":
      if (itemCart.length > 0) {
        const completedItems = changeCartFormat(itemCart);
        itemHistory.push({
          time: new Date().toLocaleString("id-ID"),
          items: completedItems,
          total: completedItems.reduce((accumulator, currentValue) => {
            return accumulator + currentValue["Sub Total"];
          }, 0),
        });
        clearItemCart();
        displayHeader("Transaction Success!", 31);
        console.log();

        let wrongInput = false;
        do {
          if (wrongInput === true) {
            console.log();
            console.error("Please enter a valid code.");
          }

          const toTheCart = await question(
            `Do you want to see your transaction history? (y/n) : `,
          );
          switch (toTheCart.toLowerCase().trim()) {
            case "y":
              return history(true);
            case "n":
              return main(true);
            default:
              wrongInput = true;
              break;
          }
        } while (wrongInput);
      } else {
        return cart(false);
      }
      break;
    case "x":
      return exit();
    case "z":
      return main(true);
    default:
      return cart(false);
  }
};
