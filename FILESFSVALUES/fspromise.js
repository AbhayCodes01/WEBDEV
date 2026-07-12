import fs from "fs/promises"

let a = await fs.readFile("Abhay.txt")

console.log(a.toString())
