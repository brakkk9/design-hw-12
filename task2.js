function createCounter(start) {
  let count = start;

  return function () {
    console.log("Regular counter:", count);
    count += 1;
  };
}

function createCounterArrow(start) {
  let count = start;

  return () => {
    console.log("Arrow  counter:", count);
    count += 1;
  };
}

console.log("=== Regular function closure ===");
const counterA = createCounter(0);
counterA();
counterA();
counterA();

const counterB = createCounter(10);
counterB();
counterB();

console.log("\n=== Arrow function closure ===");
const arrowCounter = createCounterArrow(0);
arrowCounter();
arrowCounter();
arrowCounter();

console.log("\n=== Both counters are independent ===");
counterA();
arrowCounter();
