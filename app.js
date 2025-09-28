
import { greet, minutesToHours, getFactorial, makeGroupTag } from "./utils.js";

const teamMembers = [
  "Jinwoo Kim",
  "Kerim Bulut",
  "Sunny Sunny"
];

console.log("===== Group Project Demo =====");

teamMembers.forEach(member => greet(member));
console.log("90 minutes in hours:", minutesToHours(90));
console.log("Factorial of 5:", getFactorial(5));
console.log(makeGroupTag(teamMembers));
