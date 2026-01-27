/***********************
 * Hands-On 1: Shallow Copy
 ***********************/

// Given Data
const user = {
  id: 101,
  name: "Ravi",
  preferences: {
    theme: "dark",
    language: "en"
  }
};

// 1. Create shallow copy
const userCopy = { ...user };

// 2. Modify copied object
userCopy.name = "Rahul";                  // primitive change
userCopy.preferences.theme = "light";     // nested object change

// 3. Log both objects
console.log("Original User:", user);
console.log("Copied User:", userCopy);


/***********************
 * Hands-On 2: Deep Copy
 ***********************/

// Given Data
const order = {
  orderId: "ORD1001",
  customer: {
    name: "Anita",
    address: {
      city: "Hyderabad",
      pincode: 500085
    }
  },
  items: [
    { product: "Laptop", price: 70000 }
  ]
};

// 1. Create deep copy
const orderCopy = JSON.parse(JSON.stringify(order));

// 2. Modify copied object
orderCopy.customer.address.city = "Bangalore";
orderCopy.items[0].price = 65000;

//3 log both the objects
console.log("Original Order:", order);
console.log("Copied Order:", orderCopy);
