const fs = require("fs");

try {
    fs.rmSync('Temp', {recursive: true, force: true});
    console.log('Papkalar ochirildi');
} catch (err) {
    console.error('Xato: ', err);
}