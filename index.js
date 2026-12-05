import readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let cartItems = [];
let historyItems = [];

const mainMenu = async function (firstTime = true) {
  const option = [
    { Menu: "Ordering Menu" },
    { Menu: "Your Current Plates" },
    { Menu: "Transaction History" },
  ];

  console.log("┌────────────────────────────────────────┐");
  console.log("│ Main Menu".padEnd(40, " "), "│");
  console.log("└────────────────────────────────────────┘");
  console.table(option);
  console.log("X = Exit");
  if (!firstTime) console.error("Please enter a valid number code.");
  const selected = await rl.question(`Select (0 - ${option.length - 1}): `);
  switch (selected) {
    case "0":
      return await order();
    case "1":
      return await cart();
    case "2":
      return await transactionHistory();
    case "x":
    case "X":
      return await exit();
    default:
      return await mainMenu(false);
  }
};

const order = async function (firstTime = true) {
  const option = {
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

  console.log("┌────────────────────────────────────────┐");
  console.log("│ Menu & Promo".padEnd(40, " "), "│");
  console.log("└────────────────────────────────────────┘");
  console.table(Object.keys(option));
  console.log("X = Exit, Z = Go Back to Main Menu");
  if (!firstTime) console.error("Please enter a valid number code.");
  const selected = await rl.question(
    `Select (0 - ${Object.keys(option).length - 1}): `,
  );

  if (selected.toLowerCase() === "x") return await exit();
  if (selected.toLowerCase() === "z") return await mainMenu(true);

  await validator({ selected, limit: Object.keys(option).length - 1 }, order);

  const orderDetail = async function (firstTime = true, menuType) {
    console.table(option[menuType]);
    console.log("┌────────────────────────────────────────┐");
    console.log(`│ ${menuType.padEnd(38, " ")} │`);
    console.log("└────────────────────────────────────────┘");
    console.table(option[menuType]);
    console.log("X = Exit, Z = Go Back to Main Menu");
    if (!firstTime) console.error("Please enter a valid number code.");
    const selected = await rl.question(
      `Select (0 - ${option[menuType].length - 1}): `,
    );

    if (selected.toLowerCase() === "x") return await exit();
    if (selected.toLowerCase() === "z") return await mainMenu(true);

    await validator(
      { selected, limit: option[menuType].length - 1, param: menuType },
      orderDetail,
    );

    await cartItems.push(option[menuType][Number(selected)]);
    console.log("┌────────────────────────────────────────┐");
    console.log("│ Your add new items to the cart.        │");
    console.log("└────────────────────────────────────────┘");
    return await order(true);
  };

  return await orderDetail(true, Object.keys(option)[Number(selected)]);
};

const cart = async function (firstTime = true) {
  console.log("┌────────────────────────────────────────┐");
  console.log("│ Cart Items".padEnd(40, " "), "│");
  console.log("└────────────────────────────────────────┘");
  if (cartItems.length > 0) {
    console.table(cartItems);
    console.log("X = Exit, Z = Go Back to Main Menu, Y = Checkout");
  } else {
    console.warn("No Order Yet");
    console.log("X = Exit, Z = Go Back to Main Menu");
  }

  if (!firstTime) console.error("Please enter a valid number code.");
  const selected = await rl.question(`Select: `);
  switch (selected) {
    case "y":
    case "Y":
      if (cartItems.length > 0) {
        historyItems.push({
          transactionTime: new Date(),
          transactionItem: cartItems,
          totalPrice: cartItems.reduce((accumulator, currentValue) => {
            accumulator += currentValue.price;
          }, 0),
        });
        cart = [];
      }
      return await mainMenu(true);
    case "x":
    case "X":
      return await exit();
    case "z":
    case "Z":
      return await mainMenu();
    default:
      return await cart(false);
  }
};

const transactionHistory = async function (firstTime = true) {
  console.log("┌────────────────────────────────────────┐");
  console.log("│ Transaction History".padEnd(40, " "), "│");
  console.log("└────────────────────────────────────────┘");
  console.table(historyItems);

  console.log("X = Exit, Z = Go Back to Main Menu");
  if (!firstTime) console.error("Please enter a valid number code.");
  const selected = await rl.question(`Select: `);
  switch (selected) {
    case "x":
    case "X":
      return await exit();
    case "z":
    case "Z":
      return await mainMenu();
    default:
      return await transactionHistory(false);
  }
};

const validator = async function (data, callback) {
  if (data.selected.trim() === "") await callback(false, data.param);
  if (isNaN(Number(data.selected))) await callback(false, data.param);
  if (Number(data.selected) < 0 || Number(data.selected) > data.limit) {
    await callback(false, data.param);
  }
};

const exit = async function () {
  return await rl.close();
};

try {
  await mainMenu(true);
} catch (error) {
  console.log(error);
} finally {
  rl.close();
}
