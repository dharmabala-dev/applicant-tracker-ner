module.exports = {
    upload(req, res, next) {
        res.send('Document Upload')
    },

    get_by_url(req, res, next) {
        res.send('Document Fetching')
    },

    delete(req, res, next) {
        res.send('Document Deletion')
    }
}