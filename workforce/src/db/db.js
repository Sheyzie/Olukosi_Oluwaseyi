const { Sequelize } = require('sequelize');
const config = require('../config/settings');
// const { Sequelize } = require('sequelize');
// const configJson = require('../config/config.json');  // or wherever your config.json is
// const env = process.env.NODE_ENV || 'development';
// const config = configJson[env];

const sequelize = new Sequelize(config.DB_URL, {
    logging: false,
    dialect: 'mysql',
    pool: { max: 20, min: 0, acquire: 30000 }
});

// // If config has a URL, use it; otherwise, use details
// const sequelize = config.use_env_variable
//   ? new Sequelize(process.env[config.use_env_variable], config)
//   : new Sequelize(config.database, config.username, config.password, config);

// module.exports = sequelize;


module.exports = sequelize;