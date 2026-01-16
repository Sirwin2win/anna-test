const os = require('os')
const url = require('url')


for(let i in os){
    // console.log(i)
}
// console.log(os.networkInterfaces())
console.log(os.arch())
console.log(os.platform())
console.log(os.homedir())
console.log(os.userInfo())
console.log(os.hostname())
console.log(os.version())

// URL MODULE
const webUrl = 'http://localhost:5000/api/products?year=2026&month=January&week=3#hash'
// console.log(url.parse(webUrl))
const pa = url.parse(webUrl,true)
// console.log(pa.query)
const info = pa.query
console.log(info.year)
console.log(info.month)
console.log(info.week)