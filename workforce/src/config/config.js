require('dotenv').config()


let DB_URL

try {

    DB_URL = process.env.DB_URL

    if (!DB_URL) {
        throw new Error('Environment variable DB_URL is missing. Please check your .env file.');
    }
    
}
catch (error) {
    console.log(error)
    process.exit(1); // Exit the process 
}


module.exports = {
    DB_URL,
};
