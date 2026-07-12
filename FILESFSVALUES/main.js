const fs = require("fs")

console.log(fs)

console.log("Starting")
fs.writeFileSync("Abhay.txt", "Abhay is great Invictus")
console.log("This ending will only be displayed after the Text is ")


fs.appendFile("Abhay.txt","Abhay is frustrated",(e,d)=>{
    console.log(d)
})