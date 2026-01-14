const http = require('http')
const fs = require('fs')
const demo = require('fs').promises
const path = require('path')

// for(let i in http){
//     console.log(i)
// }

// async function getName(){
//     await fs.readFile('message.js','utf8',(err,data)=>{
//         if(err) throw new Error("Error occured");

//         console.log(data)
        
//     })
// }
// getName()

fs.readFile('message.js','utf8',(err,data)=>{
    console.log(data)
})


const info = {
    name:"John Doe",
    age:20
}


demo.writeFile('info.txt','Hello demo promise\n','utf8')

demo.writeFile('Miracle.json',JSON.stringify(info,null,2),'utf8')

demo.appendFile('info.txt','This is a new day, a day of taking steps\n','utf8')
// demo.appendFile('info.txt','This is a new day, a day of taking steps\n','utf8')
// demo.appendFile('info.txt','This is a new day, a day of taking steps\n','utf8')
// demo.appendFile('info.txt','This is a new day, a day of taking steps\n','utf8')
// demo.appendFile('info.txt','This is a new day, a day of taking steps\n','utf8')

// async / await function that removes files

async function removeFile(){
    try {
        await demo.unlink('Miracle.json')
    } catch (error) {
        console.log(error)
    }
}
removeFile()

// function that removes a directory
async function removeDir(){
    try {
        await demo.rm('demo',{recursive:true,force:true})
    } catch (error) {
        console.log(error)
    }
}
removeDir()

// rename a file

async function rn(o,n){
    try {
        await demo.rename(o,n)
    } catch (error) {
        console.log(error.message)
    }
}
// rn('message.js','Anna.js')
// createing a directory

async function creating(){
    try{
        await demo.mkdir('Application/images', {recursive:true})
    }catch(error){
        console.log(error)
    }
}
creating()

// moving a file from source to destination
async function moveIt(){
    try {
        const sourceFile = 'Anna.js'
        const targetF = path.join(__dirname,'Application','images/info.txt')
        await demo.rename(sourceFile,targetF)
    } catch (error) {
        console.log(error)
    }
}

moveIt()