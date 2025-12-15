Number.prototype.times = function (callback) {
    for (let i = 0; i < this; i++) {
        callback(i);
    }
};


(3).times(i => console.log(`Apelul nr. ${i + 1}`));
