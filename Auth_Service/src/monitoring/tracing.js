const { NodeSDK } = require('@opentelemetry/sdk-node');
const {
    getNodeAutoInstrumentations,
} = require('@opentelemetry/auto-instrumentations-node');
const {
    OTLPTraceExporter,
} = require('@opentelemetry/exporter-trace-otlp-grpc');
const config = require('#src/config/config/index.js');


const url = config.monitoring.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;

if (url) {
    const traceExporter = new OTLPTraceExporter({
        url
    });

    var sdk = new NodeSDK({
        traceExporter,

        instrumentations: [
            getNodeAutoInstrumentations(),
        ],
    });

    sdk.start();
}


module.exports = sdk || null;