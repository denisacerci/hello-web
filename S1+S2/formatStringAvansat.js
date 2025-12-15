function formatStringAvansat(s, values) {
    let modified = s
    for (const key in values) {
        const placeholder = `{${key}}`
        modified = modified.replace(placeholder, values[key])
    }
    return modified
}

const text = "O {floare} este foarte {frumoasa}"
const valori = {
    floare: "lalea",
    frumoasa: "colorata"
}

console.log("ex3 result:", formatStringAvansat(text, valori))
