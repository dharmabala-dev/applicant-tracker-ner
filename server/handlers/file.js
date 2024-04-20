const { recognizeEntities, insertProfile, extractTextFromFile, blobDelete, blobUpload } = require('./common');
const { containerClient } = require('../config/azure');

async function streamToBuffer(readableStream) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        readableStream.on("data", (data) => {
            chunks.push(data instanceof Buffer ? data : Buffer.from(data));
        });
        readableStream.on("end", () => {
            resolve(Buffer.concat(chunks));
        });
        readableStream.on("error", reject);
    });
}

async function fetchBlobNames() {
    const blobNames = [];
    const blobs = containerClient.listBlobsFlat();
    for await (const blob of blobs) {
        blobNames.push(blob.name);
    }
    return blobNames;
}

async function blobDownload(blobName) {
    const blobClient = containerClient.getBlobClient(blobName);
    const downloadBlockBlobResponse = await blobClient.download();
    const downloadedBuffer = (
        await streamToBuffer(downloadBlockBlobResponse.readableStreamBody)
    );
    console.log(blobName);
    return downloadedBuffer;
}

module.exports = {
    upload(req, res, next) {
        extractTextFromFile(req.file.buffer, req.file.mimetype)
            .then((extractedText) => {
                if (extractedText && extractedText.trim() != '') {
                    recognizeEntities(extractedText)
                        .then((profile) => {
                            insertProfile(profile, req.file.originalname)
                                .then((blobName) => {
                                    if (!blobName.includes("already been uploaded")) {
                                        blobUpload(req.file, blobName)
                                            .then((result) => {
                                                res.send(result + " uploaded sucessfully");
                                            })
                                            .catch((err) => {
                                                res.status(500).send(err)
                                            });
                                    }
                                    else {
                                        res.send(blobName);
                                    }
                                })
                                .catch((err) => {
                                    res.status(500).send(err)
                                });
                        })
                        .catch((err) => {
                            res.status(500).send(err)
                        });
                }
                else {
                    res.status(400).send('File not supported')
                }
            })
            .catch((err) => {
                res.status(500).send(err)
            });
    },

    bulk_upload(req, res, next) {
        let count = req.files.length;
        const uploadedFiles = [];
        const rejectedFiles = [];
        const alreadyUploadedFiles = [];
        for (const file of req.files) {
            extractTextFromFile(file.buffer, file.mimetype)
                .then((extractedText) => {
                    if (extractedText && extractedText.trim() != '') {
                        recognizeEntities(extractedText)
                            .then((profile) => {
                                insertProfile(profile, file.originalname)
                                    .then((blobName) => {
                                        if (!blobName.includes("already been uploaded")) {
                                            blobUpload(file, blobName)
                                                .then((result) => {
                                                    count--;
                                                    uploadedFiles.push(file.originalname);
                                                    if (count == 0) {
                                                        res.send({ uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles });
                                                    }
                                                })
                                                .catch((err) => {
                                                    res.status(500).send(err)
                                                });
                                        }
                                        else {
                                            count--;
                                            alreadyUploadedFiles.push(file.originalname);
                                            if (count == 0) {
                                                res.send({ uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles });
                                            }
                                        }
                                        console.log(count + "||" + file.originalname);
                                    })
                                    .catch((err) => {
                                        res.status(500).send(err)
                                    });
                            })
                            .catch((err) => {
                                res.status(500).send(err)
                            });
                    }
                    else {
                        rejectedFiles.push(file.originalname)
                        count--;
                        console.log(count + "||" + file.originalname);
                        if (count == 0) {
                            res.send({ uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles });
                        }
                    }
                })
                .catch((err) => {
                    res.status(500).send(err)
                });
        }
    },

    get_blob(req, res, next) {
        if (req.query.blobname) {
            blobDownload(req.query.blobname)
                .then((blobBuffer) => {
                    let mimetype = '';
                    switch (req.query.blobname.slice(req.query.blobname.lastIndexOf("."))) {
                        case '.pdf':
                            mimetype = 'application/pdf';
                            break;
                        case '.docx':
                            mimetype = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
                            break;
                        case '.doc':
                            mimetype = 'application/msword';
                            break;
                        default:
                            break;
                    }
                    const filename = req.query.blobname.slice(0, req.query.blobname.lastIndexOf("_")) + req.query.blobname.slice(req.query.blobname.lastIndexOf("."));
                    res.set('Content-Type', mimetype);
                    res.set('Content-Disposition', `inline; filename=${filename}`);
                    res.send(blobBuffer);
                })
                .catch(error => {
                    console.error('Error:', error);
                    res.status(404).send('Blob not found!!!');
                });
        }
        else {
            fetchBlobNames()
                .then((blobNames) => {
                    res.send(blobNames);
                })
                .catch(error => {
                    console.error('Error:', error);
                    res.status(500).send(error);
                });
        }
    },

    delete(req, res, next) {
        blobDelete(req.query.blobname)
            .then(() => {
                res.send(req.query.blobname + ' deleted successfully');
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(404).send(`Blobname:"${req.query.blobname}" not found.`);
            });
    },

    update(req, res, next) {
        if (req.file) {
            blobUpload(req.file, req.query.blobname)
                .then((result) => {
                    res.send(result + " updated sucessfully");
                })
                .catch((err) => {
                    res.status(500).send(err)
                });
        }
        else {
            res.status(400).send("Bad Request")
        }
    },

    extract(req, res, next) {
        extractTextFromFile(req.file.buffer, req.file.mimetype)
            .then((extractedText) => {
                if (extractedText && extractedText.trim() != '') {
                    res.send(extractedText)
                }
                else if (extractedText && extractedText.trim() === '') {
                    res.status(500).send('No text detected in the file')
                }
                else {
                    res.status(400).send('Unsupported File Type. Supported file types: pdf, docx, doc.')
                }
            }
            )
            .catch(err => res.status(500).send(err))
    }
}