const { TextAnalyticsClient, AzureKeyCredential } = require("@azure/ai-text-analytics");
const { BlobServiceClient, StorageSharedKeyCredential } = require("@azure/storage-blob");


const textAnalyticsapiKey = "a674603ea9d04205baaea1d3c042b6ef";
const textAnalyticsendpoint = "https://psiddhi-phase-2-team-searchscholars-languageservice.cognitiveservices.azure.com/";

const textAnalyticsClient = new TextAnalyticsClient(textAnalyticsendpoint, new AzureKeyCredential(textAnalyticsapiKey));


const storageAccount = "searchscholarsstorage";
const storageAccountKey = "RVyrxoxTVzWCsqCAFn/dzTT3F1gfPFfrXmqWVXV77KTj6QDBauliVDp9w9lP8RKnhBF+3tu+Ry01+ASttkvKPg==";
const storageContainerName = "nina-dev";

const sharedKeyCredential = new StorageSharedKeyCredential(storageAccount, storageAccountKey);
const blobServiceClient = new BlobServiceClient(
  `https://${storageAccount}.blob.core.windows.net`,
  sharedKeyCredential
);
const containerClient = blobServiceClient.getContainerClient(storageContainerName);
const blobUrl = `https://${storageAccount}.blob.core.windows.net/${storageContainerName}/`;

module.exports = {textAnalyticsClient, containerClient, blobUrl};
