// --------------------------
// Example 1: A "normal" function that takes in a string as an argument.
// --------------------------

const greet = (name) => {
  console.log(`Hello ${name}`);
}

greet('Ada');


// --------------------------
// Example 2: Higher-order functions that take in a callback function and a number as arguments.
// --------------------------

// Example 2a: setInterval
const tick = () => { // tick === "callback function"
  console.log("Tick");
}

let count = 1;
console.log(count);
const incrementCount = () => {
  // When called, increment count and print it out
  count++;
  console.log(count);
}
// setInterval === "higher order function"
setInterval(incrementCount, 1000); // 1000ms === 1s

// Example 2b: setTimeout
setTimeout(() => {
  console.log("10 seconds have passed");
}, 10000);



