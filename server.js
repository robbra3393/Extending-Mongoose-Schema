process.env.NODE_ENV = process.env.NODE_ENV || 'development';

const configureMongoose = require('./config/mongoose');
const configureExpress = require('./config/express');

async function startServer() {
    try {
        await configureMongoose();

        const app = configureExpress();

        app.listen(3000, () => {
            console.log('Server running at http://localhost:3000/');
        });

        module.exports = app;

    } catch (error) {
        console.error('Unable to connect to MongoDB:', error);
        process.exit(1);
    }
}

startServer();