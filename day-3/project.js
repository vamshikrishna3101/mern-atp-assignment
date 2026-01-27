const users = [
  { id: 1, name: "Ravi", role: "student", active: true },
  { id: 2, name: "Anil", role: "admin", active: true },
  { id: 3, name: "Suman", role: "student", active: false }
];

const courses = [
  { id: 101, title: "JavaScript", price: 999, published: true },
  { id: 102, title: "React", price: 1499, published: false },
  { id: 103, title: "Node", price: 1299, published: true }
];

const cart = [
  { courseId: 101, qty: 1 },
  { courseId: 103, qty: 2 }
];

const roles = {
  admin: ["create", "update", "delete", "view"],
  student: ["view"]
};

//MODULE 1: USER PROCESSING ENGINE
// Get only active users
const activeUsers = users.filter(user => user.active);

// Extract names of active users
const activeUserNames = activeUsers.map(user => user.name);

// Check if any admin exists
const adminExists = users.some(user => user.role === "admin");

// Find user by id
const findUserById = (id) =>
  users.find(user => user.id === id);

// Deactivate a user immutably
const deactivateUser = (id) =>
  users.map(user =>
    user.id === id ? { ...user, active: false } : user
  );

console.log("=== MODULE 1 ===");
console.log("Active Users:", activeUsers);
console.log("Active User Names:", activeUserNames);
console.log("Admin Exists:", adminExists);
console.log("Find User (id=2):", findUserById(2));
console.log("Deactivate User (id=1):", deactivateUser(1));


//MODULE 2: COURSE CATALOG ENGINE
// Get published courses
const publishedCourses = courses.filter(course => course.published);

// Sort courses by price (high → low)
const sortedCourses = [...publishedCourses].sort(
  (a, b) => b.price - a.price
);

// Extract { title, price }
const courseSummaries = publishedCourses.map(
  ({ title, price }) => ({ title, price })
);

// Calculate total value of published courses
const totalCourseValue = publishedCourses.reduce(
  (sum, course) => sum + course.price,
  0
);

// Add a new course immutably
const addCourse = (newCourse) => [...courses, newCourse];

console.log("\n=== MODULE 2 ===");
console.log("Published Courses:", publishedCourses);
console.log("Sorted Courses:", sortedCourses);
console.log("Course Summaries:", courseSummaries);
console.log("Total Course Value:", totalCourseValue);
console.log(
  "Add New Course:",
  addCourse({ id: 104, title: "MongoDB", price: 1099, published: true })
);



 // MODULE 3: SHOPPING CART ENGINE


// Merge cart with courses
const mergedCart = cart.map(cartItem => {
  const course = courses.find(c => c.id === cartItem.courseId);
  return {
    ...cartItem,
    title: course.title,
    price: course.price
  };
});

// Calculate total cart amount
const totalCartAmount = mergedCart.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);

// Increase quantity immutably
const increaseQty = (courseId) =>
  cart.map(item =>
    item.courseId === courseId
      ? { ...item, qty: item.qty + 1 }
      : item
  );

// Remove a course from cart
const removeFromCart = (courseId) =>
  cart.filter(item => item.courseId !== courseId);

// Check if all cart items are paid courses
const allPaidCourses = cart.every(item => {
  const course = courses.find(c => c.id === item.courseId);
  return course.price > 0;
});

console.log("Merged Cart:", mergedCart);
console.log("Total Cart Amount:", totalCartAmount);
console.log("Increase Qty (101):", increaseQty(101));
console.log("Remove Course (103):", removeFromCart(103));
console.log("All Paid Courses:", allPaidCourses);

//4.
// Get all role names
const roleNames = Object.keys(roles);

// Check if student can delete
const studentCanDelete = roles.student.includes("delete");

// Flat list of unique permissions
const allPermissions = [
  ...new Set(Object.values(roles).flat())
];

// Add new role immutably
const addRole = (roleName, permissions) => ({
  ...roles,
  [roleName]: permissions
});
console.log("Role Names:", roleNames);
console.log("Student Can Delete:", studentCanDelete);
console.log("All Permissions:", allPermissions);
console.log(
  "Add Moderator Role:",
  addRole("moderator", ["view", "update"])
);
