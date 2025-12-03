const fs = require('fs');

fs.mkdirSync('./Txt fayllar', { recursive: true });
fs.writeFileSync('./Txt fayllar/students.txt','\n Bilol Tolmos Ahmad Bobur Timur')

let data = fs.readFileSync('./Txt fayllar/students.txt','utf-8') 
    
console.log(data);

 
    
