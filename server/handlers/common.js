const {textAnalyticsClient} = require('../config/azure');
const pool = require('../config/database');

function formatText(word){
    let formattedText = "";
    for(const part of word.split(" ")){
        formattedText += part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() + " ";
    }
    return formattedText.trim();
}

function filterExperience(profile){
    const dateRanges=[];
    const durations=[];
    let count = profile.experience.length;
    profile.name = profile.name.join('|');
    profile.phonenumber = profile.phonenumber.join('|');
    profile.email = profile.email.join('|');
    profile.address = profile.address.length!=0 ? profile.address.join('|') : profile.city.join('|');
    profile.city = profile.city.join('|');
    for(const experience of profile.experience){
        if(experience.subCategory=='DateRange'){
            console.log(experience.text.split(/\D+/));
            if(experience.text.split(/\D+/)!=null){
                dateRanges.push(...experience.text.split(/\D+/));
            }
        }
        if(experience.subCategory=='Duration'){
            if(experience.text.match(/\+|\d+/g)!=null){
                durations.push(...experience.text.match(/\+|\d+/g));
            }
        }
        count--;
    }
    if(durations.length!=0 && count==0){
        //console.log(durations.flatMap());
        const maxIndex = durations.indexOf(`${Math.max(...durations.filter((item) => item!="+"))}`);
        if(durations[maxIndex+1]=='+' && Number(durations[maxIndex])){
            console.log(durations[maxIndex]);
            profile.experience = durations[maxIndex]+"+"
        }
        else if(Number(durations[maxIndex])){
            console.log(durations[maxIndex]);
            profile.experience = durations[maxIndex];
        }
        else{
            profile.experience = "";
        }
    }
    else if(dateRanges.length!=0 && count==0){
        console.log(dateRanges);
        console.log(Math.max(...dateRanges)+"||"+Math.min(...dateRanges))
        if(Math.min(...dateRanges)!=0){
            const expYears = Math.max(...dateRanges) - Math.min(...dateRanges);
            //console.log(expYears);
            profile.experience = expYears;
        }
        else{
            profile.experience = "";
        }
    }
    else if(count==0){
        profile.experience = "";
    }
    return profile;
}

function filterSkill(skill){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "Skill" WHERE LOWER("name") = $1 OR LOWER("name") LIKE $2 OR LOWER("name") LIKE $3 OR LOWER("name") LIKE $4 OR LOWER("name") LIKE $5', [skill.toLowerCase(),"%|"+skill.toLowerCase(),skill.toLowerCase()+"|%","%/"+skill.toLowerCase(),skill.toLowerCase()+"/%"], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    resolve({ relevant: true, text: result.rows[0].name.includes("|") ? result.rows[0].name.split("|")[1] : result.rows[0].name, id: result.rows[0].id});
                } else {
                    resolve({ relevant: false, text: skill });
                }
            }
        });
    });
}

function filterRole(role){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "Role" WHERE LOWER("name") = $1', [role.toLowerCase()], (err, result) => {
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    //console.log(role+"||"+result.rows[0].name);
                    resolve({ relevant: true, text: result.rows[0].name, id: result.rows[0].id});
                } else {
                    resolve({ relevant: false, text: role });
                }
            }
        });
    });
}

async function filterEntity(entities){
    const profile = {
        name:[],
        experience:[],
        address:[],
        city:[],
        skills:[],
        otherskills:[],
        roles:[],
        otherroles:[],
        phonenumber:[],
        email:[],
        entities:entities
    }
    for(const entity of entities){
        switch (entity.category){
            case 'Person':
                if(!profile.name.includes(entity.text)){
                    profile.name.push(entity.text);
                }
                break;
            case 'DateTime':
                profile.experience.push(entity);
                break;
            case 'Skill':
                for(const part of entity.text.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/)){
                    await filterSkill(part)
                    .then(skill=>{
                    if(skill.relevant){
                        if(!profile.skills.map(skill=>skill.id).includes(skill.id)){
                        profile.skills.push(skill);
                        }
                    }
                    else{
                        if(!profile.otherskills.includes(entity.text)){
                        profile.otherskills.push(entity.text);
                        }
                    }
                    })
                }
                break;
            case 'Product':
                if(entity.subCategory=='Computing'){
                    for(const part of entity.text.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/)){
                        await filterSkill(part)
                        .then(skill=>{
                        if(skill.relevant){
                            if(!profile.skills.map(skill=>skill.id).includes(skill.id)){
                            profile.skills.push(skill);
                            }
                        }
                        else{
                            if(!profile.otherskills.includes(entity.text)){
                            profile.otherskills.push(entity.text);
                            }
                        }
                        })
                        await filterRole(part)
                        .then(role=>{
                        role.text = formatText(entity.text);
                        if(role.relevant){
                            if(!profile.roles.map(role=>role.text).includes(role.text)){
                            profile.roles.push(role);
                            }
                        }
                        })
                    }
                }
                break;
            case 'PersonType':
                for(const part of entity.text.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/).reverse()){
                    await filterRole(part)
                    .then(role=>{
                    role.text = formatText(entity.text);
                    if(role.relevant){
                        if(!profile.roles.map(role=>role.text).includes(role.text)){
                        profile.roles.push(role);
                        }
                    }
                    else{
                        if(!profile.otherroles.includes(role.text)&&!profile.roles.map(role=>role.text).includes(role.text)){
                        profile.otherroles.push(role.text);
                        }
                    }
                    })
                }
                break;
            case 'PhoneNumber':
                if(!profile.phonenumber.includes(entity.text)){
                    profile.phonenumber.push(entity.text);
                }
                break;
            case 'Email':
                if(!profile.email.includes(entity.text)){
                    profile.email.push(entity.text);
                }
                break;
            case 'Address':
                if(!profile.address.includes(entity.text)&&entity.confidenceScore>=0.6){
                    profile.address.push(entity.text);
                }
                break;
            case 'Location':
                if(!profile.city.includes(entity.text)&&(entity.subCategory=='GPE'||entity.subCategory=='City')&&entity.confidenceScore>=0.6){
                    profile.city.push(entity.text);
                }
                break;
            default:
                break;
        }
    }
    return filterExperience(profile);
}

function splitParagraph(text, maxLength) {
    const words = text.split(' ');
    let currentElement = '';
    const elements = [];

    for (const word of words) {
        const potentialElement = `${currentElement} ${word}`.trim();

        if (potentialElement.length <= maxLength) {
            currentElement = potentialElement;
        } else {
            elements.push(currentElement);
            currentElement = word;
        }
    }

    if (currentElement.length > 0) {
        elements.push(currentElement);
    }
    return elements;
}

module.exports = { 
async recognizeEntities(text) {
    const textElements = splitParagraph(text,5120);
    const result = await textAnalyticsClient.recognizeEntities(textElements);
    const entities = result.flatMap(item => item.entities);
    return filterEntity(entities);
},

async insertProfile(profile, filename){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "ProfileDetail" WHERE "FileName" = $1 AND "ProfileName" = $2',[filename, profile.name],(err, result)=>{
            if (err) {
                console.error('Error executing query', err);
                reject(err);
            } else {
                if (result.rows.length !== 0) {
                    resolve(result.rows[0].FileName+" already been uploaded.");
                } else {
                    pool.query('INSERT INTO "ProfileDetail"("ProfileName", "Experience", "Address", "City", "OtherRoles", "OtherSkills", "FileName") VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING "id"', [profile.name, profile.experience, profile.address, profile.city, profile.otherroles, profile.otherskills, filename], (err, result) => {
                        if (err) {
                            console.error('Error executing query', err);
                            reject(err);
                        } else {
                            if (result.rows.length !== 0) {
                                const profile_id = result.rows[0].id;
                                let count = profile.skills.length+profile.roles.length;
                                console.log(count);
                                for(const skill of profile.skills){
                                    pool.query('INSERT INTO "ProfileSkill"("profile_id", "skill_id") VALUES($1, $2)',[profile_id, skill.id],(err,result)=>{
                                        if (err) {
                                            console.error('Error executing query', err);
                                            reject(err);
                                        }
                                        else{
                                            count--;
                                            console.log(count);
                                            if(count==0){
                                                resolve(filename.slice(0,-4)+"_"+profile_id+".pdf");
                                            }
                                        }
                                    })
                                }
                                for(const role of profile.roles){
                                    pool.query('INSERT INTO "ProfileRole"("profile_id", "role_id", "role_name") VALUES($1, $2, $3)',[profile_id, role.id, role.text],(err,result)=>{
                                        if (err) {
                                            console.error('Error executing query', err);
                                            reject(err);
                                        }
                                        else{
                                            count--;
                                            console.log(count);
                                            if(count==0){
                                                resolve(filename.slice(0,-4)+"_"+profile_id+".pdf");
                                            }
                                        }
                                    })
                                }                              
                            } else {
                                resolve("Pingilikapilabi");
                            }
                        }
                    });
                }
            }
        })
    });
}
}

