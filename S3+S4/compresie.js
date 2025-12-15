const fs = require('fs');

function rleCompress(text) {
    if (typeof text !== "string") {
        throw new Error("Inputul trebuie să fie un șir de caractere!");
    }

    let compressed = "";
    let count = 1;

    for (let i = 0; i < text.length; i++) {
        if (text[i] === text[i + 1]) {
            count++;
        } else {
            compressed += text[i] + count;
            count = 1;
        }
    }

    return compressed;
}

// 🔹 Citește și scrie fișier
function compressFile(inputPath, outputPath) {
    try {
        const data = fs.readFileSync(inputPath, 'utf-8');
        const compressed = rleCompress(data);
        fs.writeFileSync(outputPath, compressed);
        console.log("Compresie realizată cu succes!");
    } catch (err) {
        console.error("Eroare:", err.message);
    }
}

// 🔹 Testare (ex: fișier text.txt -> out.txt)
compressFile("text.txt", "out.txt");
