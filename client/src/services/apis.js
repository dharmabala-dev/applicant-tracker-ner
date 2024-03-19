import api from './Client';

export const uploadSingleFile = (file) => {
    return api
        .post(`${process.env.REACT_APP_ENDPOINT_URL}/file/upload`)
        .then(payload => {
            return payload;
        });
};

export const uploadBatchFiles = (files) => {
    return api
        .post(`${process.env.REACT_APP_ENDPOINT_URL}/file/bulkupload`)
        .then(payload => {
            return payload;
        });
};