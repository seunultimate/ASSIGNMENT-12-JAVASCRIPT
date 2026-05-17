const express = require('express');
const { hostname } = require('node:os');

const basicApp = express();



basicApp.get('/',(req, res) =>{
    res.send('Welcome to my Homepage')
})

basicApp.get('/about', (req, res) =>{
    res.send('This page is all about backend')
})
basicApp.post('/submit', (req, res) =>{
    res.send('submited successfully')
})
basicApp.delete('/delete', (req, res) =>{
    res.send('deleted successfully')
})
basicApp.put('/update', (req, res) =>{
    res.send('updated successfully')
})
basicApp.patch('/patch', (req, res) =>{
    res.send('patched successfully')
})
basicApp.options('/options', (req, res) =>{
    res.send('options successfully')
})
basicApp.head('/head', (req, res) =>{
    res.send('head successfully')
})
basicApp.all('/all', (req, res) =>{
    res.send('all successfully')
})



//middlewares
//logger middleware
const logger= (req, res, next) =>{
console.log(`Request method: ${req.method}`);
console.log(`Request URL: ${req.url}`);
next();
}

//Request Time middleware
const requestTime = (req, res, next) =>{
    req.requestTime = new Date().toLocaleTimeString();
    next();
}
//Global Custom middleware
basicApp.use(requestTime)
basicApp.use(logger)

//Specific Route Auth Middleware
const auth =(req, res, next) =>{
    const isLogin = true;
    if(isLogin) {
        next();
    } else {
        res.status(401).send('Unauthorized User')
    }
}

//Different Routes
basicApp.get('/about/new', (req, res,) =>{
    res.send(`Request received at ${req.requestTime}`)
})
basicApp.post('/submit/user', (req, res) =>{
    console.log(req.body)
    res.send('Users details received succeffully')
})
basicApp.get('/dashboard',(req, res) =>{
    res.send('Welcome to M4ACE backend class');
})

//Error route
basicApp.get('/error',(req, res) =>{
    throw new Error('Something went wrong')
})



//Request and Response Object
basicApp.get('/requestInfo', (req, res) =>{
    const requestData = {
        method: req.method,
        url: req.url,
        headers: req.headers,
        hostname: req.hostname
    }
    res.json(requestData)
})

//Routers parameters: creating users Id
basicApp.get('/userId:id',(req, res)=>{
    const userId= req.params.id;
    res.send(`Here is the UserId ${userId}`)
})

//multiple route parameters
basicApp.get('/products:id/location', (req, res)=>{
    const productsId = req.params.id
    const location = req.params.id
    res.send(`this beautiful ${productsId} can be found inside this storage ${location}`)
})

//Search for id, products, name, age etc??
basicApp.get('/search', (req, res) =>{
    const name = name.query.name;
    const age = age.query.age;
    res.send(`Name: ${name}, Age: ${age}`)
})

//Post request with body??
basicApp.post('/register',(req, res)=>{
    const userData = req.body
    console.log(userData)
    res.json({message: 'User registered successfullly',
        data: userData
})
})

//Custom headers
basicApp.get('/headers', (req, res) =>{
    res.set('x-app-name', 'M4ACE SERVER')
    res.set('x-powered-by', 'Node Express')
    res.send('custom headers sent')
})

//Coolies
basicApp.get('/set-cookie',(req, res) =>{
    res.cookie('username', 'David')
    res.send('Cookie has been set')
})
basicApp.get('/get-cookie',(req, res)=>{
    const cookies = req.cookies;
    res.json(cookies)
})

//Response Object
basicApp.get('/response-demo', (req, res) =>{
    res.status(200).json({
        success: true,
        message: 'Response successful'
    })
})


module.exports = basicApp;