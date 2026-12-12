const url =
  "https://raw.githubusercontent.com/hunafazaky/koda-b11-weekly1/refs/heads/main/store/data.json";
const response = await fetch(url);
const menu = await response.json();
const itemHistory = [];
let itemCart = [];

const setItemCart = function (item, amount) {
  return (itemCart = [
    ...itemCart,
    { name: item.name, amount, price: item.price },
  ]);
};

const clearItemCart = function () {
  return (itemCart = []);
};
export { menu, itemCart, itemHistory, setItemCart, clearItemCart };
