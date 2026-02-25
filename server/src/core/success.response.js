'use stric';

const statusCodes = require('./statusCodes');
const reasonPhrases = require('./reasonPhrases');

class SuccessResponse {
    constructor({
        message,
        statusCode = statusCodes.OK,
        reasonPhrasesCode = reasonPhrases.OK,
        metadata = {},
        pagination = undefined,
    }) {
        this.message = !message ? reasonPhrasesCode : message;
        this.statusCode = statusCode;
        this.metadata = metadata;
        if (pagination !== undefined) this.pagination = pagination;
    }

    send(res, header = {}) {
        return res.status(this.statusCode).json(this);
    }
}

class OK extends SuccessResponse {
    constructor({ message, statusCode = statusCodes.OK, reasonPhrasesCode = reasonPhrases.OK, metadata, pagination }) {
        super({ message, statusCode, reasonPhrasesCode, metadata, pagination });
    }
}

class Created extends SuccessResponse {
    constructor({
        message,
        statusCode = statusCodes.CREATED,
        reasonPhrasesCode = reasonPhrases.CREATED,
        metadata,
        pagination,
    }) {
        super({ message, statusCode, reasonPhrasesCode, metadata, pagination });
    }
}

module.exports = {
    OK,
    Created,
};
