const birthYears = [
    "1995",
    "2008",
    "1987",
    "2015",
    "1972",
    "2006",
    "1999",
    "2020"
]

const getAdultAges = (years) => {
    const currentYear = new Date().getFullYear()

    const result = years
        .filter((y) => {
            const age = currentYear - Number(y)
            return age >= 18
        })
        .map((y) => {
            return currentYear - Number(y)
        })

    return result
}

console.log(getAdultAges(birthYears))



