require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();

const authenticate = function(req, res, next) {
    const authorization = req.get('Authorization');
    const [label, token] = typeof authorization === 'string' ? Array.from(authorization.split(' ')) : '';
    if (typeof token !== 'string') {
      return res.sendStatus(401);
    }
    if (label === 'Bearer') {
        req.user = {};
        if(token === process.env.API_TOKEN) {
            req.user = {
                id: 1
            }
            next();
        } else {
            jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err,user) => {
                if(err){
                    return res.sendStatus(403);
                }
                req.user = user;
                console.log('user: ',user);
                next();
            })
        }
    } else {
        return res.sendStatus(401);
    }
}

app.use(cors());
app.use(bodyParser.json());

app.use(authenticate)

app.set('view engine', 'ejs');

app.get('/', (req,res)=>{
    res.render('test');
});
app.use('/api', require('./routes/api'));

app.listen(process.env.PORT || 3000, ()=>{
    console.log('Sever is running on port 3000. Upload the files in localhost:3000 to see the result');
})