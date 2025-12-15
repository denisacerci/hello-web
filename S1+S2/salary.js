function increaseSalary(salaries, percent) {
    if (!Array.isArray(salaries)) {
        throw new Error("Primul parametru trebuie să fie un array!");
    }
    if (typeof percent !== "number") {
        throw new Error("Al doilea parametru trebuie să fie un număr!");
    }

    return salaries.map(s => s + (s * percent / 100));
}

try {
    const newSalaries = increaseSalary([3000, 4000, 5000], 10);
    console.log("Salarii mărite:", newSalaries);

    
    increaseSalary("nu e array", 10);
} catch (err) {
    console.log("Eroare:", err.message);
}
