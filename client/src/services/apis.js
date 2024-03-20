import api from './Client';

export const uploadSingleFile = (file) => {
    return api
        .post(`file/upload`)
        .then(payload => {
            return payload;
        });
};

export const uploadBatchFiles = (files) => {
    return api
        .post(`file/bulkupload`)
        .then(payload => {
            return payload;
        });
};