jest.setTimeout(15000);

jest.mock('redis', () => {
    // Create a mock of the Redis client
    const mRedisClient = {
        get: jest.fn(),
        setex: jest.fn(),
        del: jest.fn(),
        on: jest.fn(),
    };
    
    // Mock `createClient` to return the mock Redis client
    return {
        createClient: jest.fn(() => mRedisClient),
    };
});

// Your test code
const request = require('supertest');
const app = require('../../src/app');
const employee = require('../../src/services/employeeService');
const sequelize = require('../../src/db/db');
const redis = require('../../src/cache/redisClient');


beforeAll(async () => {
    await sequelize.sync({ force: true });
    await employee.createEmployee({ departmentId: 1, name: 'CacheTest', email: 'cache@test.com', departmentId: 1 });
});

afterAll(async () => {
    await sequelize.close();
});

describe('Redis cache behavior', () => {
    test('should return cached employee if available', async () => {
        // Mock Redis to return a cached employee
        console.log(redis.get)
        redis.get.mockReturnValue(JSON.stringify({ id: 1, name: 'CachedUser'}));

        const res = await request(app).get('/employees/1');

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe('CachedUser');
        expect(redis.get).toHaveBeenCalledWith('employee:1');
    });

    test('should fetch from DB and cache result on miss', async () => {
        // Mock Redis to simulate a cache miss
        redis.get.mockResolvedValue(null);
        redis.setex.mockResolvedValue('OK');

        const res = await request(app).get('/employees/1');

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe('CacheTest');
        expect(redis.setex).toHaveBeenCalled();
    });
});
