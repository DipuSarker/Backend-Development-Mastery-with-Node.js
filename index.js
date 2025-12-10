const express = require('express');

const app = express();
const PORT = 5555;

const userRouter = require('./router/userRouter');
app.use('/api/user', userRouter);
//logic goes here

app.get('/get', (req, res) => {
    res.send('Hello from GET request');
})

app.post('/post', (req, res) => {
    res.send('Hello from POST request');
})


app.put('/put', (req, res) => {
    res.send('Hello from PUT request');
})

app.delete('/delete', (req, res) => {
    res.send('Hello from DELETE request');
})

app.listen(PORT, () =>{
    console.log(`Server is running : ${PORT}`);
    
})
