require('dotenv').config()


let DB_URL
let RABBITMQ_URL
let PORT
let REDIS_URL

try {

    DB_URL = process.env.DB_URL
    RABBITMQ_URL = process.env.RABBITMQ_URL
    PORT = process.env.PORT || 3000
    REDIS_URL = process.env.REDIS_URL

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
    REDIS_URL
};
