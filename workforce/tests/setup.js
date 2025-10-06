const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const setting = require('../src/config/settings')

dotenv.config({path: './.env'});

let sequelize;

// Initialize Sequelize instance without specifying DB to allow CREATE/DROP
// const rootSequelize = new Sequelize('mysql', 'root', process.env.MYSQL_ROOT_PASSWORD, {
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT,
//     dialect: 'mysql',
//     logging: false,
// });

const rootSequelize = new Sequelize(process.env.DB_URL2, {
    logging: false,
    dialect: 'mysql',
    pool: { max: 20, min: 0, acquire: 30000 }
});

beforeAll(async () => {
  try {
        console.log('Creating test database...');
        await rootSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);

        // Connect to the test DB
        // sequelize = new Sequelize(
        // process.env.DB_NAME,
        // process.env.DB_USER,
        // process.env.DB_PASS,
        // {
        //     host: process.env.DB_HOST,
        //     dialect: 'mysql',
        //     logging: false,
        // }
        // );

        const sequelize = new Sequelize(process.env.DB_URL2, {
            logging: false,
            dialect: 'mysql',
            pool: { max: 20, min: 0, acquire: 30000 }
        });

        // Sync models (you can import models here if needed)
        await sequelize.sync({ force: true });
  } catch (err) {
        console.error('Error setting up test database:', err);
        throw err;
  }
});

afterAll(async () => {
    try {
        console.log('Dropping test database...');
        await sequelize.close();
        await rootSequelize.query(`DROP DATABASE IF EXISTS \`${process.env.TEST_DB_NAME}\`;`);
        if (rootSequelize) {
            await rootSequelize.close();
        }
    } catch (err) {
        console.error('Error cleaning up test database:', err);
    }
});

module.exports = sequelize;
