const logger = require('@services/logger');

module.exports = (request, response, next) => {
    response.sendError = function (message, status = 500){
        logger.error(message, status);
        return this.status(status).send({ message });
    };
    next();
};