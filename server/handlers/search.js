const {recognizeEntities, searchProfile} = require('./common');

module.exports = {
    analyze(req, res, next) {
        recognizeEntities(req.body.query)
        .then((profile)=>{
            //res.send(profile);
            searchProfile(profile)
            .then((result)=>{
                console.log(profile);
                res.send(result);
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send('Internal Server Error During Entity Recognition');
            });
        })
        .catch(error => {
            console.error('Error:', error);
            res.status(500).send('Internal Server Error During Entity Recognition');
        });
    },

    profile(req, res, next) {
        searchProfile(req.body.profile)
        .then((result)=>{
            res.send(result);
        })
        .catch(error => {
            console.error('Error:', error);
            res.status(500).send('Internal Server Error During Entity Recognition');
        });
    }
}