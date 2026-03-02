let products = [
  {
    id: "P01",
    name: "Laptop MacBook Pro M3",
    price: 2000,
    category: "Laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "Chuột không day Logitech",
    price: 45,
    category: "Phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "Ban phím cơ Keychron",
    price: 95,
    category: "Phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "Man hinh Dell UltraSharp",
    price: 450,
    category: "Man hinh",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony WH-1000XM5",
    price: 350,
    category: "Phụ kiện",
    inStock: true,
  },
];

// Câu 1:

const productFilter = (products) => {
  return products
    .filter((product) => product["inStock"])
    .sort((a, b) => b["price"] - a["price"]);
};
console.log(productFilter(products));

// Câu 2:

const productFind = (products, keyword) => {
  return products
    .filter((product) => product["category"] === keyword)
    .map((product) => product["name"]);
};
console.log(productFind(products, "Phụ kiện"));

// Câu 3:

const productReduce = (products) => {
  return products
    .filter((product) => product["inStock"])
    .reduce((acc, aur) => acc + aur["price"], 0);
};
console.log(productReduce(products));
