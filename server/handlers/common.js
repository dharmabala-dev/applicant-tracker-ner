const {textAnalyticsClient} = require('../config/azure');

function filterEntity(entities){
    const profile = {
        'name':[],
        'experience':[],
        'skills':[],
        'roles':[],
        'phonenumber':[],
        'email':[],
        'entities':entities
    }
    for(const entity of entities){
        switch (entity.category){
            case 'Person':
                profile.name.push(entity.text+' || confidence: '+entity.confidenceScore);
                break;
            case 'DateTime':
                profile.experience.push(entity.text+' || type: '+entity.subCategory+' || confidence: '+entity.confidenceScore);
                break;
            case 'Skill':
                profile.skills.push(entity.text+' || type: '+entity.category+' || confidence: '+entity.confidenceScore);
                break;
            case 'Product':
                if(entity.subCategory=='Computing'){
                    profile.skills.push(entity.text+' || type: '+entity.category+' || confidence: '+entity.confidenceScore); 
                }
                break;
            case 'PersonType':
                profile.roles.push(entity.text+' || confidence: '+entity.confidenceScore);
                break;
            case 'PhoneNumber':
                profile.phonenumber.push(entity.text+' || confidence: '+entity.confidenceScore);
                break;
            case 'Email':
                profile.email.push(entity.text+' || confidence: '+entity.confidenceScore);
                break;
            default:
                break;
        }
    }
    return profile;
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
}
}

