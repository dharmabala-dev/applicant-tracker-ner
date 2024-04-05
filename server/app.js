const express = require("express");
const bodyParser = require("body-parser");
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.set('view engine', 'ejs');

app.get('/', (req,res)=>{
    res.render('test');
});
app.use('/api', require('./routes/api'));

app.listen(3000, ()=>{
    console.log('Sever is running on port 3000. Upload the files in localhost:3000 to see the result');
})