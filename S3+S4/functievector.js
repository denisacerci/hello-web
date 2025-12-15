function intercalare(array1, array2) {
    let rezultat = []

    // dacă nu au aceeași lungime, returnăm array gol
    if (array1.length !== array2.length) {
        return []
    }

    for (let i = 0; i < array1.length; i++) {
        rezultat.push(array1[i])
        rezultat.push(array2[i])
    }

    return rezultat
}

console.log(intercalare(["a", "b", "c"], [1, 2, 3]))