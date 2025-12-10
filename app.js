const express = require('express');
const PORT = 1111;
const app = express();
const userRouter = require('./router/userRouter');
const morgan = require('morgan')

app.use(morgan('dev'))


//Application level MW
function loginMW(req, res, next){
    console.log(`[${new Date().toISOString()}] - ${req.method} - ${req.url}`);
    next();
}

app.use(loginMW)
app.use(express.json())

//Route level
app.use('/api/user', userRouter)

app.get('/', (req, res) => {
    res.send("Get method");
})

app.post('/post', (req, res) => {
    res.send("Post method");
})

// server
app.listen(PORT, () => {
    console.log(`Server is running : ${PORT}`);
    
})
