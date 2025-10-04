/**
 * Unit tests for business rules in LeaveService
 * Run: npm test
 */

const LeaveService = require('../../src/services/LeaveService');


describe('LeaveService business logic', () => {
    let leaveService;

    beforeEach(() => {
        leaveService = LeaveService;
    });

    test('Auto-approves short leaves (≤ 2 days)', async () => {
        const mockLeave = {
        startDate: new Date('2025-10-04'),
        endDate: new Date('2025-10-05'),
        };

        const status = await leaveService.evaluateLeave(mockLeave);
        expect(status).toBe('APPROVED');
    });

    test('Marks longer leaves as PENDING_APPROVAL', async () => {
        const mockLeave = {
        startDate: new Date('2025-10-04'),
        endDate: new Date('2025-10-08'),
        };

        const status = await leaveService.evaluateLeave(mockLeave);
        expect(status).toBe('PENDING_APPROVAL');
    });

    test('Rejects if dates are invalid', async () => {
        const mockLeave = {
        startDate: new Date('2025-10-08'),
        endDate: new Date('2025-10-04'),
        };

        await expect(leaveService.evaluateLeave(mockLeave))
        .rejects.toThrow('Invalid leave dates');
    });
});
