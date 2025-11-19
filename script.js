const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];


// 1. сумма каждого заказа


for (let i = 0; i < orders.length; i++) {
  let order = orders[i];
  let total = 0;

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    let cost = item.price * item.quantity;
    total += cost;
  }

  order.total = total;

  console.log("Заказ №" + order.id + " (" + order.customer + "): " + total + " сом.");
}


// 2. Общий доход магазина


let allIncome = 0;

for (let i = 0; i < orders.length; i++) {
  allIncome += orders[i].total;
}

console.log("\nОбщий доход магазина: " + allIncome + " сом.");


// 3. самый дорогой заказ


let expensive = orders[0];

for (let i = 1; i < orders.length; i++) {
  if (orders[i].total > expensive.total) {
    expensive = orders[i];
  }
}

console.log("\nСамый дорогой заказ сделал: " + expensive.customer + " (" + expensive.total + " сом.)");

// 4. все проданные товары

const products = {};

for (let i = 0; i < orders.length; i++) {
  for (let j = 0; j < orders[i].items.length; j++) {
    let item = orders[i].items[j];

    if (!products[item.name]) {
      products[item.name] = 0;
    }

    products[item.name] += item.quantity;
  }
}

console.log("\nСписок всех товаров:");
console.log(products);

// 5. Самый популярный товар

let mostPopularProduct = null;
let mostPopularQty = 0;

for (let name in products) {
  if (products[name] > mostPopularQty) {
    mostPopularQty = products[name];
    mostPopularProduct = name;
  }
}

console.log("\nСамый популярный товар: " + mostPopularProduct + " (куплено " + mostPopularQty + " шт.)");