function censorText(text, dictionary) {
    return text
        .split(" ")
        .map(word => dictionary.includes(word) ? word[0] + "*".repeat(word.length - 1) : word)
        .join(" ")
}

const mesaj = "pisica alearga repede si prinde soareci"
const cuvinteCenzurate = ["repede", "soareci"]

console.log("ex5 result:", censorText(mesaj, cuvinteCenzurate))
