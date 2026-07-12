const express = require('express')
const app = express()
const port = 3000

app.use(express.static("public"))
app.get('/', (req,res)=>{  // yahi syntax hai , request aayi if '/' or 'about' anything like this se match then wo respond kar diya neeche 
    res.send('Heloo world')
})



app.listen(port,()=>{
    console.log(`Example of app listending on port ${port}`)
})