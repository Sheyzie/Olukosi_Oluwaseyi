const { Sequelize } = require('sequelize');
const config = require('../config/config');


const sequelize = new Sequelize(config.DB_URL, {
    logging: false,
    dialect: 'mysql',
    pool: { max: 20, min: 0, acquire: 30000 }
});


module.exports = sequelize;