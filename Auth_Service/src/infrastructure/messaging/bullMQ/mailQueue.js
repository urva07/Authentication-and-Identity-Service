const { Queue } = require('bullmq');
const { 
    dbs: { 
        redis: {
            redisBullMQClient
        }
    } 
} = require('#src/infrastructure/database/index.js');
const config = require('#src/config/config/index.js');


const parseNonNegativeInteger = (value, fallback) => {
    if (value === undefined) return fallback;
    if (value === 'false') return false;
    return Number(value);
};

const queueName = config.messaging.bullMQ.mailQueueName || 'mail';

const mailQueue = new Queue(queueName, {
    connection: redisBullMQClient,
    defaultJobOptions: {
        attempts: config.messaging.bullMQ.mailJobAttempts,
        backoff: {
            type: config.messaging.bullMQ.mailJobBackoffType,
            delay: config.messaging.bullMQ.mailJobBackoffDelayMs
        },
        removeOnComplete: parseNonNegativeInteger(
            config.messaging.bullMQ.mailRemoveOnComplete,
            100
        ),
        removeOnFail: parseNonNegativeInteger(
            config.messaging.bullMQ.mailRemoveOnFail,
            1000
        )
    }
});

const closeMailQueue = async () => {
    await mailQueue.close();
    if (redisBullMQClient.status !== 'end') {
        await redisBullMQClient.quit();
    }
};


module.exports = {
    mailQueue,
    queueName,
    closeMailQueue
};