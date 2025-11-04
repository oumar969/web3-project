function add(x: number, y: number): number {
  return x + y
}

function multiply(x1: number, y1: number): number {
    return x1 * y1
}
function square(x2: number): number {
    return multiply(x2, x2)
}

function sumOfSquares(x3: number, y3: number): number {
    return add(square(x3), square(y3))
}

function pureExample(): void {
    console.log(sumOfSquares(2, 3)) // 13
}