require('dotenv').config()


let DB_URL
let DB_URL2
let RABBITMQ_URL
let RABBITMQ_URL2
let PORT
let REDIS_URL
let REDIS_URL2
let CONTAINERISED
let development
let CURRENT_HOST

try {

    DB_URL = process.env.DB_URL
    DB_URL2 = process.env.DB_URL2
    RABBITMQ_URL = process.env.RABBITMQ_URL
    RABBITMQ_URL2 = process.env.RABBITMQ_URL2
    PORT = process.env.PORT || 3000
    REDIS_URL = process.env.REDIS_URL
    REDIS_URL2 = process.env.REDIS_URL2
    CURRENT_HOST = process.env.CURRENT_HOST || '127.0.0.1'
    CONTAINERISED = process.env.CONTAINERISED.toLowerCase() === 'true'

    development = {
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        dialect: 'mysql',
    }

    if(!CONTAINERISED) {
        DB_URL = DB_URL2
        RABBITMQ_URL = RABBITMQ_URL2
        REDIS_URL = REDIS_URL2
    }

    if (!DB_URL) {
        throw new Error('Environment variable DB_URL is missing. Please check your .env file.');
    }

    if (!RABBITMQ_URL) {
        throw new Error('Environment variable RABBITMQ_URL is missing. Please check your .env file.');
    }

    if (!REDIS_URL) {
        throw new Error('Environment variable REDIS_URL is missing. Please check your .env file.');
    }
    
}
catch (error) {
    console.log(error)
    process.exit(1); // Exit the process 
}


module.exports = {
    DB_URL,
    RABBITMQ_URL,
    PORT,
    REDIS_URL,
    SOCKET: `${CURRENT_HOST}:${PORT}`,
    development
};
