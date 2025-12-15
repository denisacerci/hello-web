const fibonacci = (n) => {
    if (n < 0) return -1 // dacă ordinul e negativ

    if (n === 0) return 0
    if (n === 1) return 1

    let a = 0
    let b = 1
    let c

    for (let i = 2; i <= n; i++) {
        c = a + b
        a = b
        b = c
    }

    return b
}

// verificăm dacă s-a dat un parametru
if (process.argv.length <= 2) {
    console.log("not enough parameters")
} else {
    let n = parseInt(process.argv[2])
    console.log(fibonacci(n))
}