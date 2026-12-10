import readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const app = {
  menu: {},
  userCart: [],
  userTransaction: [],
  displayHeader: function (title, len) {
    // Header
    console.log();
    console.log(`┌─${"".padEnd(len, "─")}─┐`);
    console.log(`│ ${title.padEnd(len, " ")} │`);
    console.log(`└─${"".padEnd(len, "─")}─┘`);
  },
  mainMenu: async function (firstTime = true) {
    // option
    const option = {
      1: "Browse Menu & Order",
      2: "View Shopping Cart",
      3: "Transaction History",
      4: "Exit",
    };

    // Header
    this.displayHeader("Main Menu", 31);

    // Table Content
    console.table(option);
    console.log();

    // Selection
    if (!firstTime) console.error("Please enter a valid number code.");
    const selected = await rl.question(`What would you like to do today? : `);

    // Decision
    switch (selected.toLowerCase().trim()) {
      case "1":
        return this.order(true);
      case "2":
        return this.cart(true);
      case "3":
        return this.history(true);
      case "4":
        return this.exit();
      default:
        return this.mainMenu(false);
    }
  },
  order: async function (firstTime = true) {
    // Header
    this.displayHeader("Browse Menu & Order", 24);

    // Table Content
    const formattedMenu = {};
    Object.keys(this.menu).forEach((item, index) => {
      formattedMenu[index + 1] = item;
      return;
    });
    console.table(formattedMenu);
    if (this.userCart.length > 0) {
      console.log("  x = Exit  z = Main Menu  c = Go to Cart");
      console.log();
    } else {
      console.log("  x = Exit  z = Main Menu");
      console.log();
    }

    // Selection
    if (!firstTime) console.error("Please enter a valid number code.");
    const limit = Object.keys(formattedMenu).length;
    const selected = await rl.question(`What menu would you like to see? : `);

    if (this.userCart.length > 0 && selected.toLowerCase().trim() === "c")
      return this.cart(true);

    // Exit
    if (selected.toLowerCase().trim() === "x") return this.exit();
    if (selected.toLowerCase().trim() === "z") return this.mainMenu(true);

    // Validation
    return this.validator(
      { limit, selected: selected.trim() },
      this.order.bind(this),
    ).then((success) => {
      if (success) {
        // Execution
        const selectedMenuType = formattedMenu[Number(selected.trim())];
        return this.orderDetail(true, selectedMenuType);
      }
      return;
    });
  },
  orderDetail: async function (firstTime = true, selectedMenuType) {
    // Header
    this.displayHeader(selectedMenuType, 24);

    // Table Content
    const formattedMenu = {};
    this.menu[selectedMenuType].forEach((item, index) => {
      formattedMenu[index + 1] = item;
      return;
    });
    console.table(formattedMenu);
    console.log("  x = Exit  z = Main Menu");
    console.log();

    // Selection
    if (!firstTime) console.error("Please enter a valid number code.");
    const limit = Object.keys(formattedMenu).length;
    const selected = await rl.question(`Do you want to order something? : `);

    // Exit
    if (selected.toLowerCase().trim() === "x") return this.exit();
    if (selected.toLowerCase().trim() === "z") return this.mainMenu(true);

    // Validation
    const success = await this.validator(
      { limit, selected: selected.trim(), param: selectedMenuType },
      this.orderDetail.bind(this),
    );

    // Exec
    if (success) {
      let wrongNumber = false;
      let amount = 0;
      do {
        if (wrongNumber === true) {
          console.log();
          console.error("Please enter a valid number.");
        }
        amount = Number(
          await rl.question(`Please enter the number of portions : `),
        );
        if (!isNaN(amount) && Number.isInteger(amount) && amount > 0)
          wrongNumber = false;
        else wrongNumber = true;
      } while (wrongNumber);

      const item = formattedMenu[Number(selected.trim())];
      const indexOfExistedMenu = this.userCart.findIndex(
        (element) => element.name === item.name,
      );
      if (indexOfExistedMenu === -1) {
        this.userCart = [
          ...this.userCart,
          { name: item.name, amount, price: item.price },
        ];
      } else {
        this.userCart[indexOfExistedMenu].amount += amount;
      }
      this.displayHeader("Shopping Cart Updated!", 24);
      console.log();

      let wrongInput = false;
      do {
        if (wrongInput === true) {
          console.log();
          console.error("Please enter a valid code.");
        }

        const toTheCart = await rl.question(
          `Do you want to order more items? (y/n) : `,
        );
        switch (toTheCart.toLowerCase().trim()) {
          case "y":
            return this.order(true);
          case "n":
            return this.cart(true);
          default:
            wrongInput = true;
            break;
        }
      } while (wrongInput);
    }
    return;
  },
  cart: async function (firstTime = true) {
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
    if (this.userCart.length > 0) {
      const displayCart = changeCartFormat(this.userCart);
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
    if (!firstTime) console.error("Please enter a valid number code.");
    const selected = await rl.question(`Select: `);

    // Decision
    switch (selected.toLowerCase().trim()) {
      case "y":
        if (this.userCart.length > 0) {
          const completedItems = changeCartFormat(this.userCart);
          this.userTransaction.push({
            time: new Date().toLocaleString("id-ID"),
            items: completedItems,
            total: completedItems.reduce((accumulator, currentValue) => {
              return accumulator + currentValue["Sub Total"];
            }, 0),
          });
          this.userCart = [];
          this.displayHeader("Transaction Success!", 31);
          console.log();

          let wrongInput = false;
          do {
            if (wrongInput === true) {
              console.log();
              console.error("Please enter a valid code.");
            }

            const toTheCart = await rl.question(
              `Do you want to see your transaction history? (y/n) : `,
            );
            switch (toTheCart.toLowerCase().trim()) {
              case "y":
                return this.history(true);
              case "n":
                return this.mainMenu(true);
              default:
                wrongInput = true;
                break;
            }
          } while (wrongInput);
        } else {
          return this.cart(false);
        }
      case "x":
        return this.exit();
      case "z":
        return this.mainMenu(true);
      default:
        return this.cart(false);
    }
  },
  history: async function (firstTime = true) {
    // header
    console.log();
    console.log("Transaction History");
    console.log("───────────────────");

    // table Content
    if (this.userTransaction.length > 0) {
      for (let i = 0; i < this.userTransaction.length; i++) {
        const item = this.userTransaction[i];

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
    if (!firstTime) console.error("Please enter a valid number code.");
    const selected = await rl.question(`Select: `);

    // Decision
    switch (selected.toLowerCase().trim()) {
      case "x":
        return this.exit();
      case "z":
        return this.mainMenu(true);
      default:
        return this.history(false);
    }
  },
  validator: function (data, callback) {
    return new Promise( async (resolve) => {
      const { selected, limit, param } = data;
      const numCode = Number(selected);
      if (!Number.isInteger(numCode)) {
        await callback(false, param);
        resolve(false);
      } else if (numCode < 1 || numCode > limit) {
        await callback(false, param);
        resolve(false);
      } else {
        resolve(true);
      }
    })
  },
  exit: function () {
    setTimeout(() => {
      this.displayHeader("The app will be closed. See you next time~", 42);
    }, 100);
    this.userCart = [];
    this.userTransaction = [];
    return rl.close();
  },
};

try {
  const res = await fetch("https://raw.githubusercontent.com/hunafazaky/koda-b11-weekly1/refs/heads/main/data.json")
  const pizza = await res.json()
  app.menu = pizza;
  await app.mainMenu(true);
} catch (error) {
  console.error(error);
} finally {
  rl.close();
}
