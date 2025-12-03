const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}); 

rl.question("Ismingizni kiriting: ", (name) => {
    rl.question("Yoshingizni kiriting: ", (age) => {

        const content = `Ism: ${name}\n Yosh: ${age}\n`;

        fs.writeFileSync('./Txt fayllar/user_info.txt',content);

        console.log("Info yozildi");

        rl.close();
        
    }) 
})

 
    


