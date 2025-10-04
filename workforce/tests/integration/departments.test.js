/**
 * Integration test for Department endpoints
 * Uses in-memory SQLite via Sequelize test config
 */
jest.setTimeout(15000);


const request = require('supertest');
const app = require('../../src/app');
const sequelize = require('../../src/db/db');
const Department = require('../../src/models/department');


beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Department API', () => {
  test('POST /departments creates a new department', async () => {
    const res = await request(app)
      .post('/departments')
      .send({ name: 'Engineering' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);

    const dept = await Department.findOne({ where: { name: 'Engineering' } });
    expect(dept).not.toBeNull();
  });

  test('GET /departments/:id/employees returns paginated employees', async () => {
    const dept = await Department.create({ name: 'HR' });
    const res = await request(app)
      .get(`/departments/${dept.id}/employees?page=1&limit=10`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('employees');
  });
});
