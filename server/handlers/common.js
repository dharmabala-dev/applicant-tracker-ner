const textAnalyticsClient = require('../config/azure');

module.exports = { 
async analyzeTextCommon(text) {
    const result = await textAnalyticsClient.recognizeEntities(text);
    console.log(result[0].entities);
    return result;
}
}

