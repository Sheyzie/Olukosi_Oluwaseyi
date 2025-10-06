// tests/integration/cache.test.js

jest.setTimeout(15000);

jest.mock('redis', () => {
    const mRedisClient = {
        get: jest.fn(),
        setEx: jest.fn(),
        del: jest.fn(),
        on: jest.fn(),
        connect: jest.fn(),
        isOpen: false,
    };
    return {
        createClient: jest.fn(() => mRedisClient),
    };
});


const request = require('supertest');
const app = require('../../src/app');
const employee = require('../../src/services/employeeService');
const sequelize = require('../../src/db/db');
// const sequelize = require('../setup');
const { redisClient } = require('../../src/cache/redisClient');


beforeAll(async () => {
    await sequelize.sync({ force: true });
    await employee.createEmployee({ departmentId: 1, name: 'CacheTest', email: 'cache@test.com' });
});

afterAll(async () => {
    await sequelize.close();
});

describe('Redis cache behavior', () => {
    test('should return cached employee if available', async () => {
        redisClient.get.mockResolvedValue(JSON.stringify({ id: 1, name: 'CachedUser' }));

        const res = await request(app).get('/employees/1');

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe('CachedUser');
        expect(redisClient.get).toHaveBeenCalledWith('1');
    });

    test('should fetch from DB and cache result on miss', async () => {
        redisClient.get.mockResolvedValue(null);
        redisClient.setEx.mockResolvedValue('OK');

        const res = await request(app).get('/employees/1');

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe('CacheTest');
        expect(redisClient.setEx).toHaveBeenCalled();
    });
});
