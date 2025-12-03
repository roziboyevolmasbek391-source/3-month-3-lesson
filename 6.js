const fs = require("fs");

["Frontend", "Backend", "Database"].forEach(dir => {
    fs.mkdirSync(`Projects/${dir}`, { recursive: true });
});

console.log("Papkalarning barchasi yaratildi!");
