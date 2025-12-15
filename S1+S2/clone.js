function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj; // cazurile primitive
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    const clone = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            clone[key] = deepClone(obj[key]);
        }
    }
    return clone;
}

// 🔹 Testare
const original = {
    name: "Ion",
    address: { city: "București", zip: 12345 },
    skills: ["JS", "HTML", "CSS"]
};

const copy = deepClone(original);
copy.address.city = "Cluj";
copy.skills.push("Node.js");

console.log("Original:", original);
console.log("Copy:", copy);
