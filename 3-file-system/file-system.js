const fs = require("fs");


fs.writeFileSync("example.txt", "Hello from Node.js File System!");

const data = fs.readFileSync("example.txt", "utf8");
console.log("Contenu du fichier:", data);

fs.appendFileSync("example.txt", "\nTexte ajouté plus tard.");

const newData = fs.readFileSync("example.txt", "utf8");
console.log("Nouveau contenu:", newData);
