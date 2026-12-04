import readline from "node:readline/promises";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const mainMenu = {
    1: { "Menu": "Select Foods or Drinks" },
    2: { "Menu": "Your Cart" },
    3: { "Menu": "Transaction History" },
    4: { "Menu": "Exit" },
};

let selectionFail = true;

do {
    console.log(" Main Menu ")
    console.table(mainMenu)
    const selectedMainMenu = await rl.question("Select (1 - 4): ");
    if (Number(selectedMainMenu) < 5 && Number(selectedMainMenu) > 0) selectionFail = false;
    else {
        console.error("Please enter a valid number.")
        selectionFail = true;
    }
} while (selectionFail);

rl.close();
