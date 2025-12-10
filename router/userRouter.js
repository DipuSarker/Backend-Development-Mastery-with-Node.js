const express = require('express');
const router = express.Router();


router.use((req, res, next)=>{
    console.log("User route level MW");
    next();
})

function authYN(req,res, next){
    console.log('Authentication MW');
    next();
}

router.get('/', authYN,(req, res) => {
    res.send('All user information');
})

router.post('/', (req, res)=>{
    const body = req.body;
    console.log(JSON.stringify(body));
    res.send(JSON.stringify(body));    
})


module.exports = router;