// src/cache/redisClient.js
const { createClient } = require('redis');
const { REDIS_URL } = require('../config/settings'); 


const redisClient = createClient({
    url: REDIS_URL // Host and port of the Redis container
});

// Event listener for errors
redisClient.on('error', (err) => {
    console.error('Redis Client Error', err);
});

// Connect to Redis
async function connectRedis() {
    try {
        // Connect only if not connected already
        if (!redisClient.isOpen) {
            await redisClient.connect();
            console.log('Connected to Redis');
        }
    } catch (err) {
        console.error('Error connecting to Redis:', err);
    }
}

// Export the client and the connect function
module.exports = {
    redisClient,
    connectRedis
};
