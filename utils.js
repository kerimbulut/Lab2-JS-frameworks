// utils.js


export function greet(name) {
    console.log(`Welcome ${name} to Georgian College 🎓`);
  }
  

  export function minutesToHours(minutes) {
    return minutes / 60;
  }
  
 
  export function getFactorial(number) {
    let factorial = 1;
    for (let i = number; i > 0; i--) {
      factorial *= i;
    }
    return factorial;
  }
  
  
  export function makeGroupTag(members) {
    return `Team Members: ${members.join(", ")}`;
  }
  