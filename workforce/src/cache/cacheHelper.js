// src/cache/cacheHelper.js
const { redisClient } = require('./redisClient');

const DEFAULT_EXPIRATION = 60 * 5; // 5 minutes

async function getOrSetCache(key, fetchFunction, ttl = DEFAULT_EXPIRATION) {
    const cached = await redisClient.get(key);
    if (cached) {
        console.log(`Cache hit: ${key}`);
        return JSON.parse(cached);
    }

    console.log(`Cache miss: ${key}`);
    const data = await fetchFunction();
    await redisClient.setEx(key, ttl, JSON.stringify(data));
    return data;
}

async function invalidateCache(key) {
    await redisClient.del(key);
}

module.exports = {
    getOrSetCache,
    invalidateCache,
};
