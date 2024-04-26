require('dotenv').config();
const pool = require('../config/database');
const jwt = require('jsonwebtoken');

module.exports = {
    login(req, res, next) {
        pool.query('SELECT id FROM "User" WHERE "Email" = $1',[req.body.email],(err, result) => {
            if (err) {
            console.error('Error executing query', err);
            res.status(500).send(err);
            return;
            }
            else{
                if (result.rows.length !== 0) {
                    const accesstoken = jwt.sign(result.rows[0],process.env.ACCESS_TOKEN_SECRET,{ expiresIn: '1h' });
                    res.send(accesstoken);
                } else {
                    pool.query('INSERT INTO "User"("UserName", "Email") VALUES($1, $2) RETURNING id', [req.body.username, req.body.email], (err, result) => {
                        if (err) {
                            console.error('Error executing query', err);
                            res.status(500).send(err);
                        } else {
                            if (result.rows.length !== 0) {
                                const accesstoken = jwt.sign(result.rows[0],process.env.ACCESS_TOKEN_SECRET,{ expiresIn: '1h' });
                                res.send(accesstoken);
                            }
                            else{
                                res.status(500).send('Unable to insert into user table');
                            }
                        }
                    })
                }
            }
        });
    },

    view(req, res, next) {
        if(req.body.user_id&&req.body.profile_id){
            pool.query('SELECT * FROM "User" WHERE "id" = $1',[req.user.id],(err, result) => {
                if (err) {
                    console.error('Error executing query', err);
                    res.status(500).send(err);
                    return;
                }
                else{
                    if (result.rows.length !== 0) {
                        pool.query('SELECT * FROM "ProfileDetail" WHERE "id" = $1',[req.params.profile_id],(err, result) => {
                            if (err) {
                                console.error('Error executing query', err);
                                res.status(500).send(err);
                                return;
                            }
                            else{
                                if (result.rows.length !== 0) {
                                    pool.query('SELECT user_id, profile_id FROM "ViewHistory" WHERE "user_id" = $1 AND "profile_id" = $2',[req.user.id,req.params.profile_id],(err, result) => {
                                        if (err) {
                                            console.error('Error executing query', err);
                                            res.status(500).send(err);
                                            return;
                                        }
                                        else{
                                            if (result.rows.length !== 0) {
                                                pool.query('UPDATE "ViewHistory" SET "view_count" = (SELECT "view_count" FROM "ViewHistory" vh WHERE vh."user_id" = $1 AND vh."profile_id" = $2)+1, "timestamp" = $3 WHERE "user_id" = $1 AND "profile_id" = $2 RETURNING *',[req.user.id,req.params.profile_id,new Date()],(err, result) => {
                                                    if (err) {
                                                    console.error('Error executing query', err);
                                                    res.status(500).send(err);
                                                    return;
                                                    }
                                                    else{
                                                        res.send(result.rows);
                                                    }
                                                })
                                            } 
                                            else {
                                                pool.query('INSERT INTO "ViewHistory"("user_id", "profile_id", "timestamp") VALUES($1, $2, $3) RETURNING *',[req.user.id,req.params.profile_id,new Date()],(err, result) => {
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
                                    })
                                }
                                else{
                                    res.status(404).send(`Profile with ProfileId:${req.params.profile_id} not found!!!`)
                                }
                            }
                        })
                    }
                    else{
                        res.status(404).send(`User with UserId:${req.user.id} not found!!!`);
                    }
                }
            });
        }
        else{
            res.status(400).send("Bad Request");
        }
    },

    viewhistory(req, res, next){
        pool.query('SELECT * FROM "User" WHERE "id" = $1',[req.user.id],(err, result) => {
            if (err) {
            console.error('Error executing query', err);
            res.status(500).send(err);
            return;
            }
            else{
                if (result.rows.length !== 0) {
                    pool.query('SELECT pd."id", pd."ProfileName" FROM public."ViewHistory" vh JOIN "ProfileDetail" pd ON pd."id" = vh."profile_id" WHERE user_id = $1 ORDER BY "timestamp" DESC', [req.user.id], (err, result) => {
                        if (err) {
                            console.error('Error executing query', err);
                            res.status(500).send(err);
                        } else {
                            res.send(result.rows);
                        }
                    })
                } else {
                    res.status(404).send(`User with UserId:${req.user.id} not found!!!`);
                }
            }
        });
    }
}