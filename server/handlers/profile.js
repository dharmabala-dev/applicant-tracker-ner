const {deleteProfile, searchProfile, updateProfile, recognizeEntities, extractTextFromFile, blobDelete, blobUpload} = require('./common');
const pool = require('../config/database');

function filterSkill(skill){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "Skill" WHERE LOWER("name") = $1 OR LOWER("name") LIKE $2 OR LOWER("name") LIKE $3 OR LOWER("name") LIKE $4 OR LOWER("name") LIKE $5', [skill.toLowerCase(),"%|"+skill.toLowerCase(),skill.toLowerCase()+"|%","%/"+skill.toLowerCase(),skill.toLowerCase()+"/%"], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    resolve({relevant: true, skill_id: result.rows[0].id});
                } else {
                    resolve({relevant: false});
                }
            }
        });
    });
}

function filterRole(role, actualrole){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "Role" WHERE LOWER("name") = $1', [role.toLowerCase()], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    resolve({ relevant: true, role_name: actualrole, role_id: result.rows[0].id});
                } else {
                    resolve({ relevant: false, role_name: actualrole });
                }
            }
        });
    });
}

function addNewSkill(skill){
    return new Promise((resolve, reject) => {
        pool.query('INSERT INTO "Skill"("name") VALUES($1) RETURNING "id"', [skill], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    console.log(`New Skill Added:`,result.rows[0]);
                    resolve({skill_id: result.rows[0].id});
                } else {
                    reject(err);
                }
            }
        });
    })
}

function addNewRole(role){
    return new Promise((resolve, reject) => {
        pool.query('INSERT INTO "Role"("name") VALUES($1) RETURNING *', [role], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    console.log(`New Role Added:`,result.rows[0]);
                    resolve({role_name: result.rows[0].name, role_id: result.rows[0].id});
                } else {
                    reject(err);
                }
            }
        });
    })
}

function formatText(word){
    let formattedText = "";
    for(const part of word.split(" ")){
        formattedText += part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() + " ";
    }
    return formattedText.trim();
}

async function editSkillAndRole(profile){
    const skills = profile.skills.filter((skill)=>{if(Number(skill.skill_id)){return skill}});
    const newskills = profile.skills.filter((skill)=>{if(!skill.skill_id){return skill}})
    const roles = [];
    profile.roles = profile.roles.filter(value=>value).map(role => formatText(role));
    let counter = profile.roles.length + newskills.length;
    for(const newskill of newskills){
        let parts = newskill.name.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/)
        let count = parts.length;
        let added = false;
        counter--;
        for(const part of parts){
            await filterSkill(part)
            .then(skill=>{
                if(!skills.map(skill=>skill.skill_id).includes(skill.skill_id)&&skill.relevant){
                skills.push(skill);
                added=true;
                }
            })
            count--;
            if(counter===0&&added){
                profile.skills = skills;
                profile.roles = roles;
                return profile;
            }
            if(added){
                break;
            }
            if(count===0&&!added){
                let skill = parts.length > 1 ? newskill.name+"|"+parts[0] : newskill.name
                await addNewSkill(skill)
                .then(skill=>{
                    if(!skills.map(skill=>skill.skill_id).includes(skill.skill_id)){
                    skills.push(skill);
                    }
                    if(counter===0){
                        profile.skills = skills;
                        profile.roles = roles;
                        return profile;
                    }
                })
            }
        }
    }
    for(const newrole of profile.roles){
        let parts = newrole.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/)
        let count = parts.length;
        let added = false;
        counter--;
        for(const part of parts.reverse()){
            await filterRole(part, newrole)
            .then(role=>{
                if(!roles.map(role=>role.role_name).includes(role.role_name)&&role.relevant){
                roles.push(role);
                added=true;
                }
            })
            count--;
            if(counter===0&&added){
                profile.skills = skills;
                profile.roles = roles;
                return profile;
            }
            if(added){
                break;
            }
            if(count===0&&!added){
                await addNewRole(newrole)
                .then(role=>{
                    if(!roles.map(role=>role.role_name).includes(role.role_name)){
                    roles.push(role);
                    }
                    if(counter===0){
                        profile.skills = skills;
                        profile.roles = roles;
                        return profile;
                    }
                })
            }
        }
    }
    return profile;
}

async function profilemetrics(limit) {
    const metrics = {
        total_profiles:'',
        avg_experience:'',
        top_experiences: [],
        top_cities: [],
        top_skills: [],
        top_roles: []
    }
    const limitquery = Number(limit) ? `LIMIT ${limit}` : 'LIMIT all';
    return new Promise((resolve, reject) => {
        pool.query(`SELECT "Experience", COUNT(*) FROM public."ProfileDetail" WHERE "Experience" <> '' GROUP BY "Experience" ORDER BY Count DESC, "Experience" DESC ` + limitquery,(err, result) => {
            if (err) {
            console.error('Error executing query', err);
            reject(err);
            return;
            }
            metrics.top_experiences = result.rows;
            pool.query(`SELECT "City", COUNT(*) FROM public."ProfileDetail" WHERE "City" <> '' GROUP BY "City" ORDER BY Count DESC ` + limitquery,(err, result) => {
                if (err) {
                console.error('Error executing query', err);
                reject(err);
                }
                metrics.top_cities = result.rows;
                pool.query(`SELECT "name" Skill, COUNT(*) FROM public."Skill" JOIN "ProfileSkill" on "skill_id" = "id" GROUP BY "name" ORDER BY Count DESC ` + limitquery,(err, result) => {
                    if (err) {
                    console.error('Error executing query', err);
                    reject(err);
                    }
                    metrics.top_skills = result.rows;
                    pool.query(`SELECT "role_name" Role, COUNT(*) FROM public."ProfileRole" WHERE "role_name" <> '' GROUP BY "role_name" ORDER BY Count DESC ` + limitquery,(err, result) => {
                        if (err) {
                        console.error('Error executing query', err);
                        reject(err);
                        }
                        metrics.top_roles = result.rows;
                        pool.query(`SELECT COUNT(*) FROM "ProfileDetail"`,(err, result) => {
                            if (err) {
                            console.error('Error executing query', err);
                            reject(err);
                            }
                            metrics.total_profiles = result.rows[0].count;
                            pool.query(`SELECT ROUND(AVG(CAST(SUBSTRING("Experience" FROM '^[0-9]+') AS INTEGER)),1) Average FROM public."ProfileDetail" WHERE "Experience" <> ''`,(err, result) => {
                                if (err) {
                                console.error('Error executing query', err);
                                reject(err);
                                }
                                metrics.avg_experience = result.rows[0].average;
                                resolve(metrics);
                            })
                        })
                    })
                })
            })
        })
    })
}

module.exports = {
    getprofile(req, res, next) {
        if(req.query.id){
            searchProfile({id:req.query.id})
            .then((profile)=>{
                if(profile.length!=0){
                    res.send(profile);
                }
                else{
                    res.status(404).send(`No record is found for id:${req.query.id}`)
                }
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(400).send(error);
            });
        }
        else if(req.query.page_no&&req.query.count){
            searchProfile('',{page_no: req.query.page_no-1, count: req.query.count})
            .then((profile)=>{
                res.send(profile);
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send(error);
            });
        }
        else{
            searchProfile()
            .then((profile)=>{
                res.send(profile);
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send(error);
            });
        }
    },

    deleteprofile(req, res, next) {
        deleteProfile(req.params.id)
        .then((blobname)=>{
            if(blobname){
                blobDelete(blobname)
                .then(()=>{
                    res.send('Deleted successfully');
                })
                .catch(error => {
                    console.error('Error:', error);
                    res.status(404).send(`Blobname:"${blobname}" not found.`);
                });
            }
            else{
                res.status(404).send(`ProfileID:${req.params.id} not found!!!`);
            }
        })
        .catch(error => {
            res.status(404).send(`ProfileID:${req.params.id} not found!!!`);
        });
    },

    updateprofile(req, res, next){
        extractTextFromFile(req.file.buffer,req.file.mimetype)
        .then((extractedText)=>{
            if(extractedText&&extractedText.trim()!=''){
                recognizeEntities(extractedText)
                .then((profile)=>{
                    updateProfile(profile, req.params.id, req.file.originalname)
                    .then((blob)=>{
                        blobDelete(blob.oldname)
                        .then(()=>{
                            blobUpload(req.file, blob.newname)
                            .then((result)=>{
                                searchProfile({id:req.params.id})
                                .then((profile)=>{
                                    if(profile.length!=0){
                                        res.send(profile);
                                    }
                                    else{
                                        res.status(404).send(`No record is found for id:${req.params.id}`)
                                    }
                                })
                                .catch(error => {
                                    console.error('Error:', error);
                                    res.status(400).send(error);
                                });
                            })
                            .catch((err)=>{
                                res.status(500).send(err)
                            });
                        })
                        .catch(error => {
                            res.status(404).send(`Blobname:"${blob.oldname}" not found.`);
                        });
                    })
                    .catch((err)=>{
                        res.status(500).send(err)
                    });
                })
                .catch((err)=>{
                    res.status(500).send(err)
                });
            }
            else{
                res.status(400).send('File not supported')
            }
        })
        .catch((err)=>{
            res.status(500).send(err)
        });
    },

    editprofile(req,res,next){
        editSkillAndRole(req.body.profile)
        .then((profile)=>{
            updateProfile(profile, req.params.id)
            .then((blob)=>{
                searchProfile({id:req.params.id})
                .then((profile)=>{
                    if(profile.length!=0){
                        res.send(profile);
                    }
                    else{
                        res.status(404).send(`No record is found for id:${req.query.id}`)
                    }
                })
                .catch((err)=>{
                    res.status(500).send(err)
                });
            })
            .catch((err)=>{
                res.status(500).send(err)
            });
        })
        .catch((err)=>{
            res.status(500).send(err)
        });
    },

    getmetrics(req,res,next){
        if(!req.query.limit || Number(req.query.limit)){
            profilemetrics(req.query.limit)
            .then((metrics)=>{
                res.send(metrics);
            })
            .catch((err)=>{
                res.status(500).send(err)
            });
        } 
        else{
            res.sendStatus(400);
        }
    }
}