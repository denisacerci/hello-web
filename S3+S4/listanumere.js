let lista = (numere) => {
    let rs = []
    for (let i = 0; i < numere.length; i++) {
        rs.push(numere[i])
    }
    return rs
}

console.log(lista([1, 2, 3, 4, 5]))