
const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Fayl nomini kiriting: ", (filename) => {
    if (!fs.existsSync(filename)) {
        console.log("Fayl yoq")
        rl.close();
        return;
    }


    const stats = fs.statSync(filename);


    console.log(`\nFayl nomi: `, filename);
    console.log(`\nHajmi: `, stats.size);
    console.log(`\nYaratilgan sana: `, stats.birthtime);
  
    rl.close();
})