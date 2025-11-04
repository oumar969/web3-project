// Imperative style (OOP-like)
let sumImperative = 0
for (let n of [1, 2, 3]) sumImperative += n
console.log(sumImperative) // 6

// Functional style
const sum = [1, 2, 3].reduce((total, n) => total + n, 0)
console.log(sum) // 6
