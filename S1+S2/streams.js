class Stream {
    #value;
    #nextvalue;

    static #count = 0;
    constructor(value, nextValue) {
        this.#value = value;
        this.#nextvalue = nextValue;
        Stream.#count++;
    }

    get value() {
        return this.#value;
    }

    get next() {
        this.#value = this.#nextvalue(this.#value);
        return this.#value;
    }

    static get count() {
        return Stream.#count;
    }
}

class ConstantStream extends Stream {
    constructor(value) {
        super(value, value => value);
    }
}

class NextIntegerStream extends Stream {
    constructor() {
        super(0, value => value + 1);
    }
}


class EvenStream extends Stream {
    constructor(startValue) {
       
        if (startValue % 2 !== 0) {
            startValue++;
        }
        
        super(startValue, value => value + 2);
    }
}


const evenStream = new EvenStream(4); // începe de la 4

for (let i = 0; i < 10; i++) {
    console.log(`even[${i}] = ${evenStream.next}`);
}

console.log("Număr total de fluxuri create:", Stream.count);
