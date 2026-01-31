/************************************************
  1️⃣ FAT ARROW FUNCTION
************************************************/
const greet = () => {
  console.log("Hello! This is a Fat Arrow Function");
};
greet();

/************************************************
  2️⃣ PARAMETER FUNCTION
************************************************/
function add(a, b) {
  console.log("Addition =", a + b);
}
add(10, 20);

/************************************************
  3️⃣ IIFE (Immediately Invoked Function Expression)
************************************************/
(function () {
  console.log("This is an IIFE function");
})();

/************************************************
  4️⃣ CLOSURE FUNCTION
************************************************/
function outerFunction() {
  let count = 0; // outer variable

  function innerFunction() {
    count++;
    console.log("Count =", count);
  }

  return innerFunction;
}

const myClosure = outerFunction();
myClosure(); // 1
myClosure(); // 2
myClosure(); // 3
