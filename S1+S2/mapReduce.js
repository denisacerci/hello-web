const myMap = (array, fn) => {
    const result = []
    for (const item of array) {
        result.push(fn(item))
    }
    return result
}

const myReduce = (array, reducer, initialValue) => {
    let acc = initialValue
    for (const item of array) {
        acc = reducer(acc, item)
    }
    return acc
}

const values = [2, 4, 6, 8]

console.log("myMap:", myMap(values, x => x / 2))
console.log("myReduce:", myReduce(values, (sum, x) => sum + x, 0))
