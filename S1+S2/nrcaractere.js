let countDifferences = (nr1, nr2) => {
    if (nr1.length !== nr2.length) {
        return -1
    }

    let count = 0
    for (let i = 0; i < nr1.length; i++) {
        if (nr1[i] !== nr2[i]) {
            count++
        }
    }

    return count
}

console.log(countDifferences("tata", "tete"))
console.log(countDifferences("colac", "colac"))
console.log(countDifferences("xyz", "xyzt"))