import readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const foodMenu = {
  Saltzza: [
    { name: "Saltzza Personal", price: 62000 },
    { name: "Saltzza Regular", price: 132000 },
    { name: "Big Box Saltzza", price: 189000 },
  ],
  "Hot Promo": [
    { name: "L1MO 3 Topping Free Coke 1L", price: 308182 },
    { name: "L1MO 6 Topping Free Coke 1L", price: 308182 },
    { name: "Matcha Series", price: 50000 },
    { name: "Kiddie Meal", price: 50001 },
    { name: "My Box", price: 50000 },
    { name: "My Box Special", price: 63637 },
    { name: "My Box Duo", price: 77273 },
    { name: "Melts Pizza", price: 51819 },
    { name: "Party Box", price: 236364 },
    { name: "QU4RTZA", price: 145000 },
    { name: "Big Box", price: 160000 },
    { name: "L1MO 3 Topping", price: 308182 },
    { name: "L1MO 6 Topping", price: 308182 },
    { name: "Double Box Regular", price: 164546 },
    { name: "Double Box Large", price: 215455 },
  ],
  Pizza: [
    { name: "Extra Dip & Crunch", price: 15000 },
    { name: "Super Supreme", price: 50910 },
    { name: "Meat Monsta", price: 50909 },
    { name: "Super Supreme Chicken", price: 50910 },
    { name: "Meat Lovers", price: 50909 },
    { name: "Chicken Lovers", price: 50909 },
    { name: "Cheese Lovers", price: 50909 },
    { name: "American Favourite", price: 50909 },
    { name: "Pepperoni", price: 50910 },
    { name: "Super Supreme Veggie", price: 50910 },
    { name: "Tuna Melt", price: 50910 },
    { name: "Splitza Regular", price: 110909 },
    { name: "Splitza Large", price: 145454 },
  ],
  "Pasta & Rice": [
    { name: "Family Pack Creamy Baked Lasagna", price: 203636 },
    { name: "Grilled Beef Creamy Truffle", price: 70000 },
    { name: "Grilled Chicken Teriyaki", price: 65455 },
    { name: "Crispy Chicken Fettuccine", price: 70000 },
    { name: "Crispy Chicken Aglio Olio", price: 70000 },
    { name: "Mushroom Aglio Olio", price: 60909 },
    { name: "Tuna Aglio Olio", price: 65455 },
    { name: "Classic Creamy Fettuccine Beef", price: 65455 },
    { name: "Classic Creamy Fettuccine Chicken", price: 65455 },
    { name: "Classic Bolognese", price: 60909 },
    { name: "Creamy Baked Lasagna", price: 60909 },
    { name: "Cheese Beef Fusilli", price: 65455 },
    { name: "Crispy Chicken Baked Rice", price: 59091 },
    { name: "Grilled Beef Over Rice", price: 59091 },
    { name: "Chargrill Teriyaki Chicken Rice", price: 50000 },
    { name: "White Rice", price: 14545 },
  ],
  Appetizer: [
    { name: "New Orleans Chicken Wings", price: 44545 },
    { name: "Soup & Salad", price: 53636 },
    { name: "Salad Bar", price: 45455 },
    { name: "Wingstreet 6 pcs", price: 50000 },
    { name: "Soup of The Day", price: 21818 },
    { name: "Cheese Rolls", price: 35455 },
    { name: "Sausage Pastry Rolls", price: 34545 },
    { name: "Chicken Royale", price: 31819 },
    { name: "Garlic Bread", price: 30909 },
    { name: "Puff Pastry Mushroom Cream Soup", price: 34545 },
    { name: "Deluxe Beef Bruschetta", price: 32727 },
    { name: "Garlicheese Bread", price: 32727 },
    { name: "Potato Wedges", price: 30909 },
  ],
  Drinks: [
    { name: "Beli 2 Gratis 1 Juice", price: 72728 },
    { name: "Lychee Sparkle", price: 31819 },
    { name: "Blue Ocean", price: 27273 },
    { name: "Lychee Spring", price: 31819 },
    { name: "Snowy Vanilla Shake", price: 40910 },
    { name: "Strawberry Kiss Shake", price: 40910 },
    { name: "Choco Blast Shake", price: 40910 },
    { name: "Starry Bubblegum Shake", price: 45455 },
    { name: "Orange", price: 27273 },
    { name: "Watermelon Juice", price: 37273 },
    { name: "Avocado Juice", price: 27273 },
    { name: "Ginger Lemon Tea (Hot)", price: 28182 },
    { name: "Ginger Lemon Tea (Cold)", price: 32728 },
    { name: "Iced Lychee Tea", price: 32728 },
    { name: "Honey Lime Tea", price: 32728 },
    { name: "Iced Tea", price: 19091 },
    { name: "Frestea", price: 22727 },
    { name: "Sprite", price: 22727 },
    { name: "Coca Cola Zero", price: 21819 },
    { name: "Coca Cola", price: 22727 },
    { name: "Coca Cola 1 Liter", price: 24545 },
    { name: "Aqua Bottle", price: 17273 },
    { name: "Black Coffee", price: 17273 },
  ],
  "Big Deals": [
    { name: "Paket Meeting 1", price: 500000 },
    { name: "Paket Meeting 2", price: 590910 },
    { name: "Paket Resign", price: 681819 },
  ],
};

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
        return await this.order(true);
      case "2":
        return await this.cart(true);
      case "3":
        return await this.transactionHistory(true);
      case "4":
        return this.exit();
      default:
        return await this.mainMenu(false);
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
      return await this.cart(true);

    // Exit
    if (selected.toLowerCase().trim() === "x") return this.exit();
    if (selected.toLowerCase().trim() === "z") return await this.mainMenu(true);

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
    if (selected.toLowerCase().trim() === "z") return await this.mainMenu(true);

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
            return await this.order(true);
          case "n":
            return await this.cart(true);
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
                return await this.transactionHistory(true);
              case "n":
                return await this.mainMenu(true);
              default:
                wrongInput = true;
                break;
            }
          } while (wrongInput);
        } else {
          return await this.cart(false);
        }
      case "x":
        return this.exit();
      case "z":
        return await this.mainMenu(true);
      default:
        return await this.cart(false);
    }
  },
  transactionHistory: async function (firstTime = true) {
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
        return await this.mainMenu(true);
      default:
        return await this.transactionHistory(false);
    }
  },
  validator: async function (data, callback) {
    const { selected, limit, param } = data;
    const numCode = Number(selected);
    if (selected === "") {
      await callback(false, param);
      return false;
    } else if (!Number.isInteger(numCode)) {
      await callback(false, param);
      return false;
    } else if (numCode < 1 || numCode > limit) {
      await callback(false, param);
      return false;
    } else {
      return true;
    }
  },
  exit: function () {
    this.userCart = [];
    this.userTransaction = [];
    return rl.close();
  },
};

try {
  app.menu = foodMenu;
  await app.mainMenu(true);
} catch (error) {
  console.error(error);
} finally {
  rl.close();
}
