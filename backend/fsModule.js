// const { log } = require('console');
// const fs = require('fs');

// // Function to read a file
// fs.readFile("data.txt","ascii",(err,data)=>{
//     if (err) {
//         console.log("Error reading file:", err.message);
//         return;
//     }
//     console.log("File content:", data);
// });
// console.log("reques 2d data from file system ");
// console.log("File system module works!");


// const fs= require("fs");
// //filesync does not accept a callback function hence 3rd argument ois qgnored
// try{
//     const data= fs.readFileSync("data.txt","utf-8");
//     console.log("File content:", data);     
// }
// catch(err){ 
//     console.log("Error reading file:", err.message);
// }
// console.log("This will wrok after file read is complete");
// console.log("Request 2nd data from file)");
// console.log("Request 3rd File system module works!");


//Writing file (Async way/non-blocking way)
// const fs = require("fs").promises;
// fs.writeFile("code.txt","Hello from Node.js using promises!",(err)=>{
//     if (err) {
//         console.log("Error writing file:", err.message);
//         return;
//     }
//     console.log("File written successfully!");
// });


//appending data(async/non-blocking way)
// const fs = require("fs");
// fs.appendFile("data.txt","\nAppended line using appendFile method!",(err)=>{
//     if (err) {
//         console.log("Error appending file:", err.message);
//         return;
//     }   
//     console.log("File appended successfully!");
// });



// const fs = require("fs");
// fs.unlink("data.txt",(err)=>{
//     if (err) {
//         console.log("Error deleting file:", err.message);
//         return;
//     }   
//     console.log("File deleted successfully!");
// });


// const fs = require("fs");
// fs.rename("code.txt","newCode.txt",(err)=>{
//     if (err) {
//         console.log("Error renaming file:", err.message);
//         return;
//     }
//     console.log("File renamed successfully!");
// });

const fs = require("fs");
fs.mkdir("newFolder",(err)=>{
    if (err) throw err;
    console.log("Folder created successfully!");
});