const path = require('path')

for(let i in path){
    // console.log(i)
}
const filPath = path.join((__dirname,'test.js'))
// basebame
console.log(path.basename(filPath))
// extname
console.log(path.extname(filPath))
// join
const fruit = ["Apple","Banana","Cherry"]
// console.log(fruit.split())
const greet = 'Hello world everyone'
console.log(greet.split(" ")[2])
console.log(filPath.split("\\")[0])
console.log(__filename)
console.log(path.join(__dirname,'test.js'))
// parse()
console.log(path.parse(filPath))
const r = path.parse(filPath)
console.log(r.ext)
// format()
const newPath = path.format({ root: '', dir: '', base: 'test.js', ext: '.js', name: 'test' })
newPath.root = '\Users\Sirwin\Desktop'
newPath.dir = '\anna-test'
console.log(newPath)
// normalize() It removes unwanted ../. or slashes
console.log(path.normalize('\Users\..\Sirwin\.\Desktop\\\anna-test\test.js'))


