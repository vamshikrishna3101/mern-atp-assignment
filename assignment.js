const user = {
  id: 101,
  name: "Ravi",
  email: "ravi@gmail.com",
  role: "student",
  isActive: true
};
console.log(user.name)
console.log(user.email)
user.role="admin"
console.log(user.role)
delete user.isActive
console.log(user)
console.log(Object.keys(user))
//smallest in an array
let arr=[1,2,3,4,5,6,6]
let smallest=arr[0]
function small(smallest) {
  for(let i=1;i<arr.length;i++)
  {
    if(arr[i]<smallest)
    {
      smallest=arr[i];
    }
  }
  return smallest;
  
}
let res=small(1)
console.log(res)
//2.
const temperatures = [32, 35, 28, 40, 38, 30, 42];
//1. filter() temperatures above 35
re=temperatures.filter((element)=>element>35)
console.log(re)
//2. map() to convert all temperatures from Celsius → Fahrenheit
let infah=temperatures.map((element)=>element*(9/5)+32)
console.log(infah)
//3. reduce() to calculate average temperature
let avg=temperatures.reduce((accumulater,element)=>accumulater+element)
console.log(avg/temperatures.length)
//4. find() first temperature above 40
let firstfind=temperatures.find((element)=>element>40)
console.log(firstfind)
//finding index of tempareture 28
let findIndex=temperatures.findIndex((element)=>element==28)
console.log(findIndex)



//2.Scenario : You are preparing a course list for display on a website.

const courses = ["javascript", "react", "node", "mongodb", "express"];
//1. filter() courses with name length > 5
let fil=courses.filter((element)=>element.length>5)
console.log(fil)
//2. find() the course "react"
let find=courses.find((element)=>element=="react")
console.log(find)
// 3.findIndex() of "node"
let findindex=courses.findIndex((element)=>element=="node")
console.log(findindex)
// 4. map() to convert course names to uppercase
let to=courses.map((element)=>element.toUpperCase())
console.log(to)


//3.
const marks = [78, 92, 35, 88, 40, 67];
//    1. filter() marks ≥ 40 (pass marks)
fil=marks.filter((element)=>element>=40)
console.log(fil)
//2. map() to add 5 grace marks to each student
let add =marks.map((element)=>element+5)
console.log(add)
// 4. find() first mark below 40
find=marks.find((element)=>element<40)
console.log(find)
//   5. findIndex() of mark 92
findindex=marks.findIndex((element)=>element==92)
console.log(findindex)


//4.
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];
//1Use filter() to get only inStock products
let fil1=cart.filter((element)=>element.inStock==true)
console.log(fil1)
//2.Use map() to create a new array with:  { name, totalPrice }



//4.Use find() to get details of "Mouse"
find=cart.find((element)=>element.name=="Mouse")
console.log(find)
//5.Use findIndex() to find the position of "Keyboard"
let findindex1=cart.findIndex((element)=>element.name=="Keyboard")
console.log(findindex1)


//5.
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];
//1.filter() students who passed (marks ≥ 40)
let fil2=students.filter((element)=>element.marks>=40)
console.log(fil2)
/*2.map() to add a grade field
        ≥90 → A
        ≥75 → B
        ≥60 → C
        else → D*/
let gradedStudents = students.map(element => {
  let grade;

  if (element.marks >= 90) grade = "A";
  else if (element.marks >= 75) grade = "B";
  else if (element.marks >= 60) grade = "C";
  else grade = "D";

  return {
    element,
    grade: grade
  };
});

console.log(gradedStudents);
//3.reduce() to calculate average marks
let totalMarks = students.reduce(
  (accumulator, element) => accumulator + element.marks,
  0
);
let average = totalMarks / students.length;
console.log(average);
