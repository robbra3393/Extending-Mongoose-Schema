const config = require('./config');
const mongoose = require('mongoose');

module.exports = async function() {
    await mongoose.connect(config.db);

    require('../app/models/user.server.model');

    console.log('Connected to MongoDB');

    return mongoose;
};