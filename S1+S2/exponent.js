function powerGen() {
    const cache = {}; 

    const power = (base, exp) => {
        const key = `${base}^${exp}`; 

        if (key in cache) {
            console.log('found ' + key);
            return cache[key];
        }

        console.log('calculating ' + key);

        if (exp === 0) {
            cache[key] = 1; 
        } else {
            cache[key] = base * power(base, exp - 1);
        }

        return cache[key];
    };

    return power;
}

const power = powerGen();

console.log(power(2, 5)); 
console.log(power(2, 3)); 
console.log(power(3, 4)); 
