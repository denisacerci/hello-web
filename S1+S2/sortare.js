function sortObjects(arr, key) {
    return arr.sort((a, b) => {
        if (a[key] < b[key]) return -1
        if (a[key] > b[key]) return 1
        return 0
    })
}

const produse = [
    { nume: "Laptop", pret: 3500 },
    { nume: "Telefon", pret: 2500 },
    { nume: "Căști", pret: 400 }
]

console.log("ex6 result:", sortObjects(produse, "pret"))
