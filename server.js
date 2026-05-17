//Express Module
const express = require('express')
const basicApp = require('./basicApp')
const cookieParser = require('cookie-parser')


//Port
const port = 3200;

//Json Parsing middleware
basicApp.use(express.json())

//Static File Middleware
basicApp.use(express.static('public'))

//cookie parser middleware
basicApp.use(cookieParser())


//Handling Error
basicApp.use((err, req, res, next)=>{
    console.log(err.message);
    res.status(500).send('Internal Server Error')
})

//Running Server
basicApp.listen(port, () =>{
    console.log(`server running on http://localhost:${port}`)
})