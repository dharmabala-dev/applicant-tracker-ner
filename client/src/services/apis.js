import api from './Client';
import axios from 'axios';
const API_URL = process.env.REACT_APP_ENDPOINT_URL;
const API_TOKEN = process.env.REACT_APP_API_TOKEN;

//File Handling

// Profile Upload
export const uploadSingleFile = (file) => {
    return axios
        .post(`${API_URL}file/upload`, file, {
            headers: {
                Authorization: "Bearer " + API_TOKEN,
            },
        })
        .then(payload => {
            return payload;
        });
};

export const uploadBatchFiles = (files) => {
    return axios
        .post(`${API_URL}file/bulkupload`, files, {
            headers: {
                Authorization: "Bearer " + API_TOKEN,
            },
        })
        .then(payload => {
            return payload;
        });
};

// File Download

export const fetchResume = (fileName) => {
    return api
        .get(`file/fetch?blobname=${fileName}`)
        .then(payload => {
            return payload;
        });
};

// Fetch All Files
export const fetchAllResumes = (fileName) => {
    return api
        .get(`file/fetch`)
        .then(payload => {
            return payload;
        });
};

// Search functionality (Landing page and search result)

export const extractEntities = (query) => {
    return api
        .post(`search/analyze`, query)
        .then(payload => {
            return payload;
        });
};

export const searchProfile = (bodyParameters) => {
    return api
        .post(`search/profile`, bodyParameters)
        .then(payload => {
            return payload;
        });
};

// Application user APIs
export const saveUserDetails = (userDetails) => {
    return api
        .post(`user/login`, userDetails)
        .then(payload => {
            return payload;
        });
};

// Recent searches
export const saveRecentSearch = (bodyParameters) => {
    return api
        .post(`user/view`, bodyParameters)
        .then(payload => {
            return payload;
        });
};

export const login = (body) => {
    return axios
        .post(`${API_URL}user/login`, body, {
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + API_TOKEN,
            },
        })
        .then(payload => {
            return payload;
        });
};


export const postRecentSearches = (profileId) => {
    return api
        .post(`user/view/${profileId}`)
        .then(payload => {
            return payload;
        });
};

export const viewRecentSearches = () => {
    return api
        .get(`user/viewhistory`)
        .then(payload => {
            return payload;
        });
};

// Search Filter Dropdown APIs

// Dropdown1
export const genericRoles = () => {
    return api
        .get(`filter/role`)
        .then(payload => {
            return payload;
        });
};

// Dropdown2
export const specificRoles = (roleId) => {
    return api
        .get(`filter/role?id=${roleId}`)
        .then(payload => {
            return payload;
        });
};

// Dropdown3
export const skillList = () => {
    return api
        .get(`filter/skill`)
        .then(payload => {
            return payload;
        });
};

export const profileDetailsById = (id) => {
    return api
        .get(`profile/get?id=${id}`)
        .then(payload => {
            return payload;
        });
}


export const editProfileById = (id, body) => {
    return api
        .put(`profile/edit/${id}`, body)
        .then(payload => {
            return payload;
        });
}