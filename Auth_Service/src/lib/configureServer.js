const config = require('#src/config/config/index.js');


const configureServer = (mainApp) => {
    if (!mainApp) {
        throw new Error("configureServer function must be provided with an instance of express app.")
    }

    const {
        connectionInactivityTimeoutMs,
        connectionKeepAliveTimeoutMs,
        reqHeadersTimeoutMs,
        reqTimeoutMs,
        maxConnections
    } = config.apps.mainApp;

    mainApp.setTimeout(connectionInactivityTimeoutMs);
    mainApp.keepAliveTimeout = connectionKeepAliveTimeoutMs;
    mainApp.headersTimeout = reqHeadersTimeoutMs;
    mainApp.requestTimeout = reqTimeoutMs;
    mainApp.maxConnections = maxConnections;
}


module.exports = configureServer;