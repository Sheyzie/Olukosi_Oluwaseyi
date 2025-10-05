/**
 * Integration test for Department endpoints
 * Uses in-memory SQLite via Sequelize test config
 */
jest.setTimeout(15000);


const request = require('supertest');
const app = require('../../src/app');
const sequelize = require('../../src/db/db');
const { Department, Employee, LeaveRequest } = require('../../src/models')
// const Department = require('../../src/models/department');
// const Employee = require('../../src/models/employee');
// const LeaveRequest = require('../../src/models/leaveRequest');
const producer = require('../../src/queue/producer');
jest.mock('../../src/queue/producer'); // Automatically uses the mock


beforeEach(async () => {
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


describe('Integration: POST /leave-requests', () => {
    let department, employee;

    beforeAll(async () => {
        await sequelize.sync({ force: true }); // Clean DB

        department = await Department.create({
            name: 'Accounts'
        });

        employee = await Employee.create({
            name: 'Jane Doe',
            email: 'jane.doe@mail.com',
            departmentId: department.id
        });
    });

    afterAll(async () => {
        await sequelize.close();
    });

    test('Creates a leave request and publishes to queue', async () => {
        const payload = {
            employeeId: employee.id,
            startDate: '2025-10-10',
            endDate: '2025-10-11'
        };

        const res = await request(app)
            .post('/leave-requests')
            .send(payload)
            .expect(201);

        // Check response
        expect(res.body).toHaveProperty('data');

        expect(res.body.data.employeeId).toBe(payload.employeeId);

        // Check DB
        const leaveInDb = await LeaveRequest.findByPk(res.body.data.id);
        expect(leaveInDb).not.toBeNull();
        expect(leaveInDb.status).toBe('PENDING');

        // Check RabbitMQ producer was called
        expect(producer.publishLeaveRequested).toHaveBeenCalledWith(
            expect.objectContaining({
                leaveId: leaveInDb.id,
                employeeId: payload.employeeId,
                startDate: new Date(payload.startDate),
                endDate: new Date(payload.endDate),
            })
        );
    });
});
