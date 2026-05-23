// 1) ობიექტიდან property-ის წაშლა
function removeProperty(obj, prop) {
  const newObj = { ...obj };
  delete newObj[prop];
  return newObj;
}

// მაგალითი
console.log(removeProperty({ name: "Ana", age: 25 }, "age"));
// { name: "Ana" }



// 2) ლიდერბორდის შექმნა
function createLeaderboard(arr) {
  return [...arr]
    .sort((a, b) => b.score - a.score)
    .map((user, index) => ({
      ...user,
      rank: index + 1
    }));
}

// მაგალითი
const players = [
  { name: "Ana", score: 50 },
  { name: "Nika", score: 80 },
  { name: "Luka", score: 70 }
];

console.log(createLeaderboard(players));



// 3) ყველაზე გრძელი title
function getLongestTitle(arr) {
  return arr.reduce((longest, current) => {
    return current.title.length > longest.title.length
      ? current
      : longest;
  });
}

// მაგალითი
const movies = [
  { title: "Up", year: 2009 },
  { title: "The Lord of the Rings", year: 2001 }
];

console.log(getLongestTitle(movies));



// 4) საშუალო ასაკი დეპარტამენტების მიხედვით
function averageAgeByDept(arr) {
  const data = {};

  arr.forEach(user => {
    if (!data[user.dept]) {
      data[user.dept] = { total: 0, count: 0 };
    }

    data[user.dept].total += user.age;
    data[user.dept].count++;
  });

  const result = {};

  for (let dept in data) {
    result[dept] = Math.round(
      data[dept].total / data[dept].count
    );
  }

  return result;
}

// მაგალითი
const users1 = [
  { name: "Ana", dept: "HR", age: 25 },
  { name: "Nika", dept: "IT", age: 30 },
  { name: "Luka", dept: "IT", age: 22 }
];

console.log(averageAgeByDept(users1));



// 5) კომენტარებში სიტყვების რაოდენობა
function countWords(arr) {
  return arr.reduce((sum, item) => {
    if (!item.comment.trim()) return sum;

    return sum + item.comment.trim().split(/\s+/).length;
  }, 0);
}

// მაგალითი
const comments = [
  { id: 1, comment: "Hello world" },
  { id: 2, comment: "This is great!" },
  { id: 3, comment: "" }
];

console.log(countWords(comments)); // 5



// 6) users-ის დაჯგუფება department-ის მიხედვით
function groupByDepartment(users) {
  const result = {};

  users.forEach(user => {
    if (!result[user.department]) {
      result[user.department] = [];
    }

    result[user.department].push(user);
  });

  for (let dept in result) {
    result[dept].sort((a, b) => b.salary - a.salary);
  }

  return result;
}

// მაგალითი
const users2 = [
  { name: "Ana", department: "HR", salary: 2000 },
  { name: "Nika", department: "IT", salary: 5000 },
  { name: "Luka", department: "IT", salary: 3500 },
  { name: "Mariam", department: "HR", salary: 3000 }
];

console.log(groupByDepartment(users2));



// 7) cart-ის საბოლოო ფასი
function calculateTotal(cart) {
  return cart.reduce((total, item) => {
    const discountedPrice =
      item.price - (item.price * item.discountPercent) / 100;

    return total + discountedPrice * item.quantity;
  }, 0);
}

// მაგალითი
const cart = [
  { title: "Laptop", price: 2000, quantity: 1, discountPercent: 10 },
  { title: "Mouse", price: 50, quantity: 2, discountPercent: 0 },
  { title: "Keyboard", price: 100, quantity: 1, discountPercent: 20 }
];

console.log(calculateTotal(cart)); // 1980



// 8) users მასივის ობიექტად გადაქცევა
function arrayToObject(users) {
  return users.reduce((obj, user) => {
    obj[user.id] = user;
    return obj;
  }, {});
}

// მაგალითი
const users3 = [
  { id: 1, name: "Ana", age: 25 },
  { id: 2, name: "Nika", age: 30 },
  { id: 3, name: "Luka", age: 22 }
];

console.log(arrayToObject(users3));