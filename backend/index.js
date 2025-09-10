const express = require ("express")
const cors = require ("cors")

const app = express()
const PORT = 5000

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

let username = "ram"
let password = 1234

app.post("/login", function(req, res){
    console.log(req.body.username)

    if (req.body.username === username && Number(req.body.password) === password){
        res.send(true)
    }
    else{
        res.send(false)
    }
})

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
})