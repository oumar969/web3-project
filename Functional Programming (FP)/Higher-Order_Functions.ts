// Takes a function as an argument
const applyTwice = (fn: (n: number) => number, x: number): number => fn(fn(x))
const double = (x: number): number => x * 2
console.log(applyTwice(double, 3)) // 12

// Returns a function
export const add = (x: number) => (y: number): number => x + y
const add5 = add(5)
console.log(add5(10)) // 15
