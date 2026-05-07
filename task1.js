try {
  console.log("area before defs:", getCalculation("area")("circle", 10));
} catch (e) {
  console.log("getCalculation before def →", e.constructor.name);
}

try {
  console.log("calculateArea before def:", calculateArea("square", 5));
} catch (e) {
  console.log("calculateArea before def →", e.constructor.name);
}

console.log("typeof calculateArea before def:", typeof calculateArea);

try {
  console.log("typeof calculatePerimeter before def:", typeof calculatePerimeter);
} catch (e) {
  console.log("typeof calculatePerimeter before def →", e.constructor.name);
}

function calculateArea(shape, value) {
  if (shape === "circle") return Math.PI * value * value;
  if (shape === "square") return value * value;
  throw new Error(`Unknown shape: "${shape}"`);
}

const calculatePerimeter = function (shape, value) {
  if (shape === "circle") return 2 * Math.PI * value;
  if (shape === "square") return 4 * value;
  throw new Error(`Unknown shape: "${shape}"`);
};

function getCalculation(type) {
  if (type === "area") return calculateArea;
  if (type === "perimeter") return calculatePerimeter;
  throw new Error(`Unknown type: "${type}"`);
}

console.log("\n-- after definitions --");
console.log("circle area r=10:      ", getCalculation("area")("circle", 10).toFixed(4));
console.log("square area s=5:       ", getCalculation("area")("square", 5));
console.log("circle perimeter r=10: ", getCalculation("perimeter")("circle", 10).toFixed(4));
console.log("square perimeter s=5:  ", getCalculation("perimeter")("square", 5));

console.log("typeof calculateArea:      ", typeof calculateArea);
console.log("typeof calculatePerimeter: ", typeof calculatePerimeter);
console.log("typeof getCalculation:     ", typeof getCalculation);
