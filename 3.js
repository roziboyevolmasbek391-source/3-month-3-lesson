const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}); 

rl.question("Bugungi dardizzi yozin: ", (text) => {
    const date = new Date().toLocaleString();


    const data = `${date}\n${text}\n--------------------\n`;

        fs.appendFileSync('./Txt fayllar/diary.txt',data);

        console.log("Info yozildi");

        rl.close();
        
    }) 


 
    