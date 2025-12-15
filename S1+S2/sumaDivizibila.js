function sumDivisibleBy(arr, divisor) {
    const filtered = arr.filter(num => num % divisor === 0)
    const total = filtered.reduce((acc, n) => acc + n, 0)
    return total
}

const numbers = [9, 18, 27, 10, 25, 36, 40]
const divisor = 9

const result2 = sumDivisibleBy(numbers, divisor)
console.log("ex2 result:", result2)

