const fs = require("fs");
const path = require("path");

fs.readdir(process.cwd(), (error,files) =>{
    if (error) {
        return console.error('Xato: ',error);
    }

    files
        .filter(file => path.extname(file) === '.txt')
        .forEach(file => console.log(file));
});