const logger = require('#src/utils/logger.js');


if (!process.env.MAIL_QUEUE_NAME) {
    logger.fatal('MAIL_QUEUE_NAME environment variable is not set');
    process.exit(1);
}


module.exports = {
    bullMQ: {
        mailQueueName: process.env.MAIL_QUEUE_NAME,
        mailJobAttempts: process.env.MAIL_JOB_ATTEMPTS || 3,
        mailJobBackoffType: process.env.MAIL_JOB_BACKOFF_TYPE || 'exponential',
        mailJobBackoffDelayMs: process.env.MAIL_JOB_BACKOFF_DELAY_MS || 1000,
        mailRemoveOnComplete: process.env.MAIL_REMOVE_ON_COMPLETE || 100,
        mailRemoveOnFail: process.env.MAIL_REMOVE_ON_FAIL || 1000
    }
}