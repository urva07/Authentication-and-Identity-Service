require('dotenv').config();

module.exports = {
    apps: require('./apps'),
    auth: require('./auth'),
    database: require('./database'),
    services: require('./services'),
    email: require('./email'),
    shutdown: require('./shutdown'),
    monitoring: require('./monitoring'),
    messaging: require('./messaging')
}