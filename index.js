const express=require('express')
var cors = require('cors')
const app=express()
app.use(cors())
app.use(express.json())

const port=process.env.PORT||3000
app.get('/',(req,res)=>{
    res.send('users server in running')
})
app.post('/users',(req,res)=>{
    console.log('users post method')
    console.log(req.body)
    const newUser=req.body;
    newUser.id=users.length+1;
    users.push(newUser)
    res.send(newUser);
})
const users=[
    {id:1,name:'Sabana',email:'sabana@gmail.com'},
    {id:2,name:'Sabnoor',email:'sabnoor@gmail.com'},
    {id:3,name:'Sabila',email:'sabila@gmail.com'}
]
app.get('/users',(req,res)=>{
    res.send(users)
})

app.listen(port,()=>{
    console.log(`User Server running on port ${port}`)
})