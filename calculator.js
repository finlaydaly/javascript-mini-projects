function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }
function mul(a, b) { return a * b; }
function div(a, b) { return b !== 0 ? a / b : "Cannot divide by zero"; }
console.log(add(2, 3), sub(5, 2), mul(4, 3), div(10, 2));
