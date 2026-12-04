import readline from "node:readline/promises";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });


const mainMenu = async function() {
    const menu = {
        1: { "Menu": "Ordering Menu" },
        2: { "Menu": "Your Current Plates" },
        3: { "Menu": "Transaction History" },
        4: { "Menu": "Exit" },
    };
    
    console.log(" Main Menu ")
    console.table(mainMenu)
    const selectedMainMenu = await rl.question("Select (1 - 4): ");
    switch (selectedMainMenu) {
        case "1":
            await orderingMenu()
            // code
            break;
            
        case "2":
            await yourCurrentPlates()
            // code
            break;
            
        case "3":
            await transactionHistory()
            // code
            break;
            
        case "4":
            await exitProgram()
            // code
            break;
        
        default:
            console.error("Please enter a valid number.")
            await mainMenu()
            // code
    }
}

const orderingMenu = async function() {
    
}

try {
    await mainMenu()
} catch(error) {
    console.log("Error Occured")
}

rl.close();
