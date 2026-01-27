const now = new Date();

const year = now.getFullYear();

const monthNames = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const month = monthNames[now.getMonth()]; // human readable

const date = now.getDate();

const dayNames = [
  "Sunday","Monday","Tuesday","Wednesday",
  "Thursday","Friday","Saturday"
];
const day = dayNames[now.getDay()];

const hours = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();

console.log("Year:", year);
console.log("Month:", month);
console.log("Date:", date);
console.log("Day:", day);
console.log("Time:", hours, minutes, seconds);

const dd = String(now.getDate()).padStart(2, "0");
const mm = String(now.getMonth() + 1).padStart(2, "0");
const yyyy = now.getFullYear();

const hh = String(now.getHours()).padStart(2, "0");
const min = String(now.getMinutes()).padStart(2, "0");
const sec = String(now.getSeconds()).padStart(2, "0");

const formattedDate = `${dd}-${mm}-${yyyy} ${hh}:${min}:${sec}`;
console.log(formattedDate);

//Assignment 2: Date Comparison & Validation
let enrollmentDeadline = new Date("2026-01-20");
let today = new Date();
if (today < enrollmentDeadline) {
  console.log("Enrollment Open");
} else {
  console.log("Enrollment Closed");
}
function isValidDate(dateStr) {
  const date = new Date(dateStr);
  const [year, month, day] = dateStr.split("-").map(Number);

  return (
    date.getFullYear() === year &&
    date.getMonth() + 1 === month &&
    date.getDate() === day
  );
}

const inputDate = "2026-02-30";

if (isValidDate(inputDate)) {
  console.log("Valid Date");
} else {
  console.log("Invalid Date");
}

//Assignment 3: Age Calculator
let dob = "2000-05-15";
function calculateAge(dobStr) {
  const birthDate = new Date(dobStr);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  return age;
}

console.log("Age:", calculateAge(dob));


