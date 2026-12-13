import { question, exit } from "../utils/readline.js";
import { itemHistory } from "../store/data.js";
import { main } from "./main.js";

export const history = async function (firstTime = true) {
  // header
  console.log();
  console.log("Transaction History");
  console.log("───────────────────");

  // table Content
  if (itemHistory.length > 0) {
    for (let i = 0; i < itemHistory.length; i++) {
      const item = itemHistory[i];

      console.log(`Transaction ${i + 1}:`);
      console.table(item.items);
      console.log(`Total Price      : Rp${item.total},-`);
      console.log(`Transaction Time : ${item.time}`);
      console.log("────────────────────────────────────────────────────");
      console.log();
    }
  } else {
    console.log();
    console.log("  - No Transaction Yet -");
    console.log();
  }

  console.log("  x = Exit  z = Main Menu");
  console.log();

  // Selection
  if (!firstTime) {
    console.error("Please enter a valid number code.");
  }
  const selected = await question(`Select: `);

  // Decision
  switch (selected.toLowerCase().trim()) {
    case "x":
      return exit();
    case "z":
      return main(true);
    default:
      return history(false);
  }
};
