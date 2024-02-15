const express = require("express");
const app = express();

app.get('/', (req,res)=>{
    res.send('Welecome to NINA Backend');
});
app.use('/api', require('./routes/api'));

app.listen(3000, ()=>{
    console.log('Sever is running on port 3000');
})