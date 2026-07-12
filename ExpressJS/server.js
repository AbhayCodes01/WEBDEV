const express = require('express')
 
const app = express()

const port = 3000

// app.get or app.post or app.delete(path,handler)  // this is the syntax 
app.get('/', (req, res)=>{
    res.send("Hello WOrld saalo ")
})

app.get('/about', (req, res)=>{
    res.send("About US saalo ")
}) // jab bhi koi url pe /about click karega usse about us dikhaega 

app.get('/contact', (req, res)=>{
    res.send("HConnect with us ")
})
// jab bhi koi url pe /contact click karega usse Contact us dikhaega

app.get('/blog', (req, res)=>{
    res.send("BLOGs ")
})
// app.get('/blog/introtoJS', (req, res)=>{
//     res.send("HConnect with us ")
// })
// app.get('/blog/Intro to python ', (req, res)=>{
//     res.send("HConnect with us ")
// })



// this is very redundant and we will use express to simplify that 


app.get('/blog/:slug', (req, res)=>{
     res.send(`Helloo ${req.params.slug}`)
})

// same way you can do for multiple requests 

app.get('/blog/:slug/:second', (req, res)=>{
     res.send(`Helloo ${req.params.slug} and ${req.params.second}`)
})
app.listen(port, ()=>{
    console.log(`Example of app listening on ${port}`)

})