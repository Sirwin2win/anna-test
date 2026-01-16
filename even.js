const EventEmitter = require('events')
// create events Emmitter instance
const myEmitter = new EventEmitter()

// Register an event lister
myEmitter.on('greet',()=>{
    console.log("Good day everyone")
})

// Emit to fire the 'greet' event
myEmitter.emit('greet')

// Register a 'square' event
myEmitter.on('square',n=>{
    console.log(n**2)
})
// fire the 'square' event
myEmitter.emit('square',6)
// Reister a 'rectangle' event
myEmitter.on('rectangle',(l,w)=>{
    console.log(l*w)
})
myEmitter.emit('rectangle',6,3)