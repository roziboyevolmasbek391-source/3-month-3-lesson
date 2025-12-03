const fs = require("fs");

fs.rename("draft.txt", "final.txt", (err) => {
    if (err) {
        console.log(" Xatolik:", err);
    } else {
        console.log(" Fayl nomi muvaffaqiyatli o'zgartirildi!");
    }
});
