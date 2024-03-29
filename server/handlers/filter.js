const {recognizeEntities, searchProfile} = require('./common');
const pool = require('../config/database');

module.exports = {
    skill(req, res, next) {
        pool.query('SELECT * FROM "Skill"',(err, result) => {
            if (err) {
            console.error('Error executing query', err);
            res.status(500).send(err);
            return;
            }
            else{
                res.send(result.rows);
            }
        });
    },
    role(req, res, next) {
        if(req.query.id){
            pool.query('SELECT DISTINCT "role_name" FROM "ProfileRole" WHERE "role_id" = $1',[req.query.id],(err, result) => {
                if (err) {
                console.error('Error executing query', err);
                res.status(500).send(err);
                return;
                }
                else{
                    res.send(result.rows.map(role=>role.role_name));
                }
            });
        }
        else{
            pool.query('SELECT * FROM "Role"',(err, result) => {
                if (err) {
                console.error('Error executing query', err);
                res.status(500).send(err);
                return;
                }
                else{
                    res.send(result.rows);
                }
            });
        }
    }
}