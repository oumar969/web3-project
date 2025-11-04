const numbers = [1, 2, 3, 4, 5]

// map
const doubled = numbers.map(n => n * 2) // [2,4,6,8,10]

// filter
const even = numbers.filter(n => n % 2 === 0) // [2,4]

// reduce
const total = numbers.reduce((sum, n) => sum + n, 0) // 15

