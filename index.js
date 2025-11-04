import dotenv from "dotenv"

dotenv.config({
  path: "./.env",
})

let databse = process.env.name
let username = process.env.database

console.log(username);
console.log(databse);


console.log("hello backend");
console.log("hello nodemon");
