const express = require('express');
const blogApp = express();
const port = 3300
blogApp.use(express.json())

let posts = [
    {id: 1,
        title: 'First Blog' ,
        content: 'This is ultimate tech lab blog post'
    },
    {
        id:2,
        title:'Learning backend',
        content: 'M4ACE has been helpful in my backend development journey'
    }
]

//home
blogApp.get('/', (req, res) =>{
    res.send('Welcome to ultimate tech lab blog')
})

//creating post
blogApp.post('/posts', (req, res)=>{
    const {title, content} = req.body;
    if(!title || content) {
        return res.status(400).json({ sucees: false, message: 'Title and content required'}) 
    }
        const newPost = {id: posts.length + 1, title, content};
        posts.push(newPost);
        res.status(200).json({success: true, message: 'Post created succefully',
            data: newPost
        }) 
})

//Get All post
blogApp.get('/posts', (req, res) =>{
    res.status(200).json({
        sucees: true, total: posts.length, data:posts
    })
})

//Get single posts
blogApp.get('/posts:id', (req, res)=>{
    const postId = parseInt(req.params.id);
    const post = posts.find(post => post.id === postId);
    
    if(!post){
        return res.status(404).json({success: false, message: 'Post not found'})
        }
        res.status(200).json({ success: true, message: 'Post exist', data:post})
})




blogApp.use((err, req, res, next)=>{
    console.log(err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error'})
})
blogApp.listen(port, () =>{
    console.log(`server running at http://localhost:${port}`)
})