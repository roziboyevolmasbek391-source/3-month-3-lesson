const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Fayl nomini kiriting: ", (name) =>{
    
    if (!fs.existsSync(name)) {
        console.log(" Bunday fayl mavjud emas!");
        rl.close();
        return;
    }

    fs.unlink(name, (err) => {
        if(err){
            console.log(err);
        } else {
            console.log("Fayl ochdi!!");
        }
        rl.close();
    });
});