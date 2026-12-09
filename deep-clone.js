function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
  );
}
const original = { a: 1, b: { c: [1, 2, 3] } };
const copy = deepClone(original);
copy.b.c.push(4);
console.log(original.b.c, copy.b.c);
