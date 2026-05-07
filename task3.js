function greetUser(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
 
greetUser();
greetUser("Dmytro");
 
const user = {
  name: "Alice",
  sayHiRegular: function () {
    console.log("regular this.name:", this.name);
  },
  sayHiArrow: () => {
    console.log("arrow this.name:", this?.name ?? "undefined");
  },
};
 
user.sayHiRegular();
user.sayHiArrow();
 
console.log("\n-- var vs let --");
for (var i = 0; i < 3; i++) {}
console.log("var i after loop:", i);
 
for (let j = 0; j < 3; j++) {}
try {
  console.log("let j after loop:", j);
} catch (e) {
  console.log("let j after loop →", e.constructor.name);
}
 
console.log("\n-- closure in loop --");
const varFns = [];
for (var v = 0; v < 3; v++) varFns.push(() => v);
console.log("var:", varFns.map(fn => fn()));
 
const letFns = [];
for (let l = 0; l < 3; l++) letFns.push(() => l);
console.log("let:", letFns.map(fn => fn()));

