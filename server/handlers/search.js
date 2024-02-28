const {recognizeEntities} = require('./common');

module.exports = {
    analyze(req, res, next) {
        recognizeEntities(req.body.query)
            .then((result)=>{
                res.send(result)
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send('Internal Server Error During Entity Recognition');});
    }
}