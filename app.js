const http = require('http')

const info = {
    name:"John Doe",
    age:20
}
const server = http.createServer((req,res)=>{
    const {url, method} = req
    // res.writeHead(200,{
    //     "Content-type":"application/json"
    // })
    // res.end(JSON.stringify(info,null,2))

    res.writeHead(200,{
        "Content-type":"text/plain"
    })
    res.end(`The url is ${url} and the method is ${method}`)
   
})
const port = 4000
server.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})