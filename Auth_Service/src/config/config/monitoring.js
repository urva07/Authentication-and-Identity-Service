const logger = require('#src/utils/logger.js');


if (!process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT) {
    logger.warn('OTEL_EXPORTER_OTLP_TRACES_ENDPOINT is not set. Traces will not be exported.');
}


module.exports = {
    OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT
};