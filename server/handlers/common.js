const {textAnalyticsClient, containerClient} = require('../config/azure');
const WordExtractor = require("word-extractor");
const pdf = require('pdf-parse');
const pool = require('../config/database');

function buildQuery(profile, pagination){
    let query="";
    if(profile.skills&&profile.skills.length!=0){
        query+=`JOIN "ProfileSkill" ps ON pd.id = ps.profile_id \n`;
    }
    if(profile.roles&&profile.roles.length!=0){
        query+=`JOIN "ProfileRole" pr ON pd.id = pr.profile_id \n`;
    }
    query+=`WHERE `;
    skillquery=[];
    rolequery=[];
    count = Object.keys(profile).length;
    for(const index in profile){
        if(profile[index]!=''){
            switch (index){
                case 'id':
                    let ids = profile.id.split(',').map(id=>{if(Number(id)){return id}}).filter(value=>value).join(",")
                    query+= (`pd."${index}" IN (${ids}) AND `);
                    break;
                case 'skills':
                    let skills = profile.skills.map(skill=>{if(Number(skill.skill_id)){return skill.skill_id}}).filter(value=>value).join(',');
                    if(skills!=""){
                        skillquery.push(`"skill_id" IN (${skills})`);
                    }
                    break;
                case 'roles':
                    let role_ids = profile.roles.map((role)=>{if(!role.role_name&&Number(role.role_id)){return role.role_id}}).filter(value=>value).join(',');
                    let role_names = profile.roles.map(role=>{if(role.role_name){return role.role_name.toLowerCase()}}).filter(value=>value).join("','");
                    if(role_ids!=""){
                        rolequery.push(`"role_id" IN (${role_ids})`);
                    }
                    if(role_names!=""){
                        rolequery.push(`LOWER("role_name") IN ('${role_names}')`);
                    }
                    break;
                case 'OtherSkills':
                    for(const value of profile[index]){
                        skillquery.push(`'${value.toLowerCase()}' = ANY (SELECT LOWER(value) FROM UNNEST("${index}") AS value)`)
                    }
                    break;
                case 'OtherRoles':
                    for(const value of profile[index]){
                        rolequery.push(`'${value.toLowerCase()}' = ANY (SELECT LOWER(value) FROM UNNEST("${index}") AS value)`)
                    }
                    break;
                case 'Experience':
                    if(profile[index].includes("+")){
                        query+= (`(CAST(SUBSTRING("${index}" FROM '^[0-9]+') AS INTEGER) > CAST(SUBSTRING('${profile[index]}' FROM '^[0-9]+') AS INTEGER) OR "${index}" = '${profile[index]}') AND `);
                    }
                    else if(profile[index].includes("-")){
                        query+= (`CAST(SUBSTRING("${index}" FROM '^[0-9]+') AS INTEGER) <= CAST(SUBSTRING('${profile[index]}' FROM '^[0-9]+') AS INTEGER) AND `);
                    }
                    else{
                        query+= (`"${index}" = '${profile[index]}' AND `);
                    }
                    break;
                case 'City':
                    query+= `(LOWER("${index}") = '${profile[index].toLowerCase()}' OR LOWER("${index}") LIKE '%|${profile[index].toLowerCase()}|%' OR LOWER("${index}") LIKE '${profile[index].toLowerCase()}|%' OR LOWER("${index}") LIKE '%|${profile[index].toLowerCase()}') AND `;
                    break;
                case 'Note':
                    const note = profile[index].toLowerCase().replace(/\s+/g,' ').trim();
                    query+= (`LOWER("${index}") LIKE '%${note}%' AND `);
                    break;
                case 'ProfileName':
                    const name = profile[index].toLowerCase().replace(/\s+/g,' ').trim();
                    query+= (`LOWER("${index}") LIKE '%${name}%' AND `);
                    break;
                default:
                    query+= (`LOWER("${index}") = '${profile[index].toLowerCase()}' AND `);
                    break;
            }
        }
        count--;
    }
    if(count==0){
        if(skillquery.length!=0){
            query+= "("+skillquery.join(" OR ")+") AND ";
        }
        if(rolequery.length!=0){
            query+= "("+rolequery.join(" OR ")+") AND ";
        }
    }
    if(pagination){
        return query+`1=1 ORDER BY pd."id" OFFSET '${pagination.page_no*pagination.count}' ROWS FETCH NEXT '${pagination.count}' ROWS ONLY`
    }
    else{
        return query+`1=1 ORDER BY pd."id"`;
    }
}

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
    let count = profile.Experience.length;
    profile.ProfileName = profile.ProfileName.join('|');
    profile.PhoneNumber = profile.PhoneNumber.join('|');
    profile.Email = profile.Email.join('|');
    profile.Address = profile.Address.length!=0 ? profile.Address.join('|') : profile.City.join('|');
    profile.City = profile.City.join('|');
    for(const experience of profile.Experience){
        if(experience.subCategory=='DateRange'){
            if(experience.text.split(/\D+/)!=null){
                dateRanges.push(...experience.text.split(/\D+/));
            }
        }
        if(experience.subCategory=='Duration'){
            if(experience.text.match(/\-|\+|\d+/g)!=null){
                durations.push(...experience.text.match(/\-|\+|\d+/g));
            }
        }
        count--;
    }
    if(durations.length!=0 && count==0){
        const maxIndex = durations.indexOf(`${Math.max(...durations.filter((item) => item!="+"&&item!="-"))}`);
        if(durations[maxIndex+1]=='+' && Number(durations[maxIndex])){
            console.log(durations[maxIndex]);
            profile.Experience = durations[maxIndex]+"+"
        }
        else if(durations[maxIndex+1]=='-' && Number(durations[maxIndex])){
            console.log(durations[maxIndex]);
            profile.Experience = durations[maxIndex]+"-"
        }
        else if(Number(durations[maxIndex])){
            console.log(durations[maxIndex]);
            profile.Experience = durations[maxIndex];
        }
        else{
            profile.Experience = "";
        }
    }
    else if(dateRanges.length!=0 && count==0){
        console.log(dateRanges);
        console.log(Math.max(...dateRanges)+"||"+Math.min(...dateRanges))
        if(Math.min(...dateRanges)!=0){
            const expYears = Math.max(...dateRanges) - Math.min(...dateRanges);
            profile.Experience = expYears;
        }
        else{
            profile.Experience = "";
        }
    }
    else if(count==0){
        profile.Experience = "";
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
                    resolve({relevant: true, skill_id: result.rows[0].id});
                } else {
                    resolve({relevant: false});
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
                    resolve({ relevant: true, role_name: result.rows[0].name, role_id: result.rows[0].id});
                } else {
                    resolve({ relevant: false, role_name: role });
                }
            }
        });
    });
}

async function filterViaCategory(entities){
    const profile = {
        ProfileName:[],
        Experience:[],
        Address:[],
        City:[],
        skills:[],
        OtherSkills:[],
        roles:[],
        OtherRoles:[],
        PhoneNumber:[],
        Email:[]
    }
    for(const entity of entities){
        switch (entity.category){
            case 'Person':
                if(!profile.ProfileName.includes(entity.text)){
                    profile.ProfileName.push(entity.text);
                }
                break;
            case 'DateTime':
                profile.Experience.push(entity);
                break;
            case 'Skill':
                for(const part of entity.text.split(/\s|\.|\-|(?<=[a-z][a-z])(?=[A-Z](?=\s|[A-Z]))/)){
                    await filterSkill(part)
                    .then(skill=>{
                    if(skill.relevant){
                        if(!profile.skills.map(skill=>skill.skill_id).includes(skill.skill_id)){
                        profile.skills.push(skill);
                        }
                    }
                    else{
                        if(!profile.OtherSkills.includes(entity.text)){
                        profile.OtherSkills.push(entity.text);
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
                            if(!profile.skills.map(skill=>skill.skill_id).includes(skill.skill_id)){
                            profile.skills.push(skill);
                            }
                        }
                        else{
                            if(!profile.OtherSkills.includes(entity.text)){
                            profile.OtherSkills.push(entity.text);
                            }
                        }
                        })
                        await filterRole(part)
                        .then(role=>{
                        role.role_name = formatText(entity.text);
                        if(role.relevant){
                            if(!profile.roles.map(role=>role.role_name).includes(role.role_name)){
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
                    role.role_name = formatText(entity.text);
                    if(role.relevant){
                        if(!profile.roles.map(role=>role.role_name).includes(role.role_name)){
                        profile.roles.push(role);
                        }
                    }
                    else{
                        if(!profile.OtherRoles.includes(role.role_name)&&!profile.roles.map(role=>role.role_name).includes(role.role_name)){
                        profile.OtherRoles.push(role.role_name);
                        }
                    }
                    })
                }
                break;
            case 'PhoneNumber':
                if(!profile.PhoneNumber.includes(entity.text)){
                    profile.PhoneNumber.push(entity.text);
                }
                break;
            case 'Email':
                if(!profile.Email.includes(entity.text)){
                    profile.Email.push(entity.text);
                }
                break;
            case 'Address':
                if(!profile.Address.includes(entity.text)&&entity.confidenceScore>=0.6){
                    profile.Address.push(entity.text);
                }
                break;
            case 'Location':
                if(!profile.City.includes(entity.text)&&(entity.subCategory=='GPE'||entity.subCategory=='City')&&entity.confidenceScore>=0.6){
                    profile.City.push(entity.text);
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
async blobDelete(blobName){
    const blobClient = containerClient.getBlobClient(blobName);
    await blobClient.delete({deleteSnapshots: 'include'});
},

async blobUpload(file, blobName){
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const uploadBlobResponse = await blockBlobClient.uploadData(file.buffer);
    return file.originalname;
},

async extractTextFromFile(fileBuffer,mimetype) {
    if(mimetype==='application/pdf'){
        const data = await pdf(fileBuffer);
        return data.text.replace(/\s+/g, ' ');
    }
    else if(mimetype==='application/vnd.openxmlformats-officedocument.wordprocessingml.document'||mimetype==='application/msword'){
        const extractor = new WordExtractor();
        const extracted = extractor.extract(fileBuffer);
        return extracted.then(data =>  data.getBody().replace(/\s+/g, ' '));
    }
    else{
        return;
    }
},

async recognizeEntities(text) {
    const textElements = splitParagraph(text,5120);
    const result = await textAnalyticsClient.recognizeEntities(textElements);
    const entities = result.flatMap(item => item.entities);
    return filterViaCategory(entities);
},

async insertProfile(profile, filename){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "ProfileDetail" WHERE "FileName" = $1 AND "ProfileName" = $2',[filename, profile.ProfileName],(err, result)=>{
            if (err) {
                console.error('Error executing query',err);
                reject('Error executing query');
                return;
            } else {
                if (result.rows.length !== 0) {
                    resolve(result.rows[0].FileName+" already been uploaded.");
                } else {
                    pool.query('INSERT INTO "ProfileDetail"("ProfileName", "Experience", "Address", "City", "Email", "PhoneNumber", "OtherRoles", "OtherSkills", "FileName") VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING "id"', [profile.ProfileName, profile.Experience, profile.Address, profile.City, profile.Email, profile.PhoneNumber, profile.OtherRoles, profile.OtherSkills, filename], (err, result) => {
                        if (err) {
                            console.error('Error executing query',err);
                            reject('Error executing query');
                            return;
                        } else {
                            if (result.rows.length !== 0) {
                                const profile_id = result.rows[0].id;
                                let count = profile.skills.length+profile.roles.length;
                                console.log(count);
                                for(const skill of profile.skills){
                                    pool.query('INSERT INTO "ProfileSkill"("profile_id", "skill_id") VALUES($1, $2)',[profile_id, skill.skill_id],(err,result)=>{
                                        if (err) {
                                            console.error('Error executing query',err);
                                            reject('Error executing query');
                                            return;
                                        }
                                        else{
                                            count--;
                                            console.log(count);
                                            if(count==0){
                                                resolve(filename.slice(0,filename.lastIndexOf("."))+"_"+profile_id+filename.slice(filename.lastIndexOf(".")));
                                            }
                                        }
                                    })
                                }
                                for(const role of profile.roles){
                                    pool.query('INSERT INTO "ProfileRole"("profile_id", "role_id", "role_name") VALUES($1, $2, $3)',[profile_id, role.role_id, role.role_name],(err,result)=>{
                                        if (err) {
                                            console.error('Error executing query',err);
                                            reject('Error executing query');
                                            return;
                                        }
                                        else{
                                            count--;
                                            console.log(count);
                                            if(count==0){
                                                resolve(filename.slice(0,filename.lastIndexOf("."))+"_"+profile_id+filename.slice(filename.lastIndexOf(".")));
                                            }
                                        }
                                    })
                                }                              
                            } else {
                                console.error('Insert query returned null');
                                reject('Insert query returned null');
                            }
                        }
                    });
                }
            }
        })
    });
},

async searchProfile(profile='', pagination=false){
    return new Promise((resolve, reject) => {
        pool.query('SELECT DISTINCT pd.* FROM "ProfileDetail" pd '+buildQuery(profile, pagination),(err, result) => {
            if (err) {
                console.log('SELECT DISTINCT pd.* FROM "ProfileDetail" pd '+buildQuery(profile, pagination));
                console.error('Error executing query',err);
                reject('Error executing query');
                return;
            }
            else {
                console.log('QUERY:\nSELECT DISTINCT pd.* FROM "ProfileDetail" pd \n'+buildQuery(profile, pagination));
                if (result.rows.length !== 0){
                    let count = 2*result.rows.length;
                    let output = result.rows;
                    for(const profile of output){
                        pool.query('SELECT ps.skill_id,s.name FROM "ProfileSkill" ps JOIN "Skill" s ON s.id = ps.skill_id WHERE "profile_id" = $1',[profile.id],(err, result) => {
                            if (err) {
                                console.error('Error executing query',err);
                                reject('Error executing query');
                                return;
                            }
                            else{
                                profile['skills'] =  [...result.rows];
                                count--;
                                console.log(count);
                                if(count===0){                     
                                    resolve(output);
                                }
                            }
                        });
                        pool.query('SELECT role_name FROM "ProfileRole" WHERE "profile_id" = $1',[profile.id],(err, result) => {
                            if (err) {
                                console.error('Error executing query',err);
                                reject('Error executing query');
                                return;
                            }
                            else{
                                profile['roles'] =  result.rows.map(role=>role.role_name);
                                count--;
                                console.log(count);
                                if(count===0){                        
                                    resolve(output);
                                }
                            }
                        });
                    }
                }
                else{
                    resolve(result.rows);
                }
            }
        });
    });
},

async deleteProfile(id){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "ProfileDetail" WHERE "id" = $1',[id],(err, result) => {
            if (err) {
                console.error('Error executing query',err);
                reject('Error executing query');
                return;
            }
            else {
                if (result.rows.length !== 0){
                    const blobName = result.rows[0]["FileName"].slice(0,result.rows[0]["FileName"].lastIndexOf("."))+"_"+id+result.rows[0]["FileName"].slice(result.rows[0]["FileName"].lastIndexOf("."));
                    pool.query('DELETE FROM "ProfileSkill" WHERE "profile_id" = $1',[id],(err, result) => {
                        if (err) {
                            console.error('Error executing query',err);
                            reject('Error executing query');
                            return;
                        }
                        else {
                            pool.query('DELETE FROM "ProfileRole" WHERE "profile_id" = $1',[id],(err, result) => {
                                if (err) {
                                    console.error('Error executing query',err);
                                    reject('Error executing query');
                                    return;
                                }
                                else {
                                    pool.query('DELETE FROM "ViewHistory" WHERE "profile_id" = $1;',[id],(err, result) => {
                                        if (err) {
                                            console.error('Error executing query',err);
                                            reject('Error executing query');
                                            return;
                                        }
                                        else {
                                            pool.query('DELETE FROM "ProfileDetail" WHERE "id" = $1;',[id],(err, result) => {
                                                if (err) {
                                                    console.error('Error executing query',err);
                                                    reject('Error executing query');
                                                    return;
                                                }
                                                else {
                                                    resolve(blobName);
                                                }
                                            })
                                        }
                                    })
                                }
                            })
                        }
                    })
                }
                else{
                    reject(`ProfileID:${id} doesnt exist`);
                }
            }
        })
    })
},

async updateProfile(profile, id, filename=''){
    return new Promise((resolve, reject) => {
        pool.query('SELECT * FROM "ProfileDetail" WHERE "id" = $1',[id],(err, result) => {
            if (err) {
                console.error('Error executing query',err);
                reject('Error executing query');
                return;
            }
            else{
                if(result.rows.length !== 0){
                    const existingFileName = result.rows[0]["FileName"];
                    const oldBlobName = existingFileName.slice(0,existingFileName.lastIndexOf("."))+"_"+id+existingFileName.slice(existingFileName.lastIndexOf("."));
                    console.log(filename!=''? filename:existingFileName);
                    pool.query('DELETE FROM "ProfileSkill" WHERE "profile_id" = $1',[id],(err, result) => {
                        if (err) {
                            console.error('Error executing query',err);
                            reject('Error executing query');
                            return;
                        }
                        else {
                            pool.query('DELETE FROM "ProfileRole" WHERE "profile_id" = $1',[id],(err, result) => {
                                if (err) {
                                    console.error('Error executing query',err);
                                    reject('Error executing query');
                                    return;
                                }
                                else {
                                    pool.query('UPDATE "ProfileDetail" SET "ProfileName" = $1, "Experience" = $2, "Address" = $3, "City" = $4, "Email" = $5, "PhoneNumber" = $6, "OtherRoles" = $7, "OtherSkills" = $8, "Note" = $9, "FileName" = $10, "HrReject" = $11 WHERE "id" = $12', [profile.ProfileName, profile.Experience, profile.Address, profile.City, profile.Email, profile.PhoneNumber, profile.OtherRoles, profile.OtherSkills, profile.Note, filename!=''? filename:existingFileName, profile.HrReject ? profile.HrReject : 0, id], (err, result) => {
                                        if (err) {
                                            console.error('Error executing query',err);
                                            reject('Error executing query');
                                            return;
                                        } 
                                        else {
                                            let count = profile.skills.length+profile.roles.length;
                                            console.log(count);
                                            for(const skill of profile.skills){
                                                pool.query('INSERT INTO "ProfileSkill"("profile_id", "skill_id") VALUES($1, $2)',[id, skill.skill_id],(err,result)=>{
                                                    if (err) {
                                                        console.error('Error executing query',err);
                                                        reject('Error executing query');
                                                        return;
                                                    }
                                                    else{
                                                        count--;
                                                        console.log(count);
                                                        if(count==0){
                                                            resolve({newname: filename.slice(0,filename.lastIndexOf("."))+"_"+id+filename.slice(filename.lastIndexOf(".")), oldname: oldBlobName});
                                                        }
                                                    }
                                                })
                                            }
                                            for(const role of profile.roles){
                                                pool.query('INSERT INTO "ProfileRole"("profile_id", "role_id", "role_name") VALUES($1, $2, $3)',[id, role.role_id, role.role_name],(err,result)=>{
                                                    if (err) {
                                                        console.error('Error executing query',err);
                                                        reject('Error executing query');
                                                        return;
                                                    }
                                                    else{
                                                        count--;
                                                        console.log(count);
                                                        if(count==0){
                                                            resolve({newname: filename.slice(0,filename.lastIndexOf("."))+"_"+id+filename.slice(filename.lastIndexOf(".")), oldname: oldBlobName});
                                                        }
                                                    }
                                                })
                                            }
                                        }
                                    })
                                }
                            })
                        }
                    })
                }
                else{
                    reject(`ProfileID:${id} doesnt exist`);
                }
            }
        })
    })
}

}

