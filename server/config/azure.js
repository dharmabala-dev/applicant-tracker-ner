const { TextAnalyticsClient, AzureKeyCredential } = require("@azure/ai-text-analytics");

const apiKey = "a674603ea9d04205baaea1d3c042b6ef";
const endpoint = "https://psiddhi-phase-2-team-searchscholars-languageservice.cognitiveservices.azure.com/";

const textAnalyticsClient = new TextAnalyticsClient(endpoint, new AzureKeyCredential(apiKey));

module.exports = textAnalyticsClient;
