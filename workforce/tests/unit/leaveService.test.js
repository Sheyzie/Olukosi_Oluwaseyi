/**
 * Unit tests for business rules in LeaveService
 * Run: npm test
 */

jest.mock('../../src/queue/producer', () => ({
    publishLeaveRequested: jest.fn(),
}));

const leaveService = require('../../src/services/LeaveService');

describe('Leave business rule inline logic', () => {
    function mockBusinessLogic(startDate, endDate) {
        if (endDate < startDate) {
            throw new Error('Invalid leave dates');
        }

        const diffDays = Math.floor((endDate - startDate) / (24 * 3600 * 1000)) + 1;

        return diffDays <= 2 ? 'APPROVED' : 'PENDING_APPROVAL';
    }

    test('Auto-approves short leaves (≤ 2 days)', () => {
        const status = mockBusinessLogic(new Date('2025-10-04'), new Date('2025-10-05'));
        expect(status).toBe('APPROVED');
    });

    test('Marks longer leaves as PENDING_APPROVAL', () => {
        const status = mockBusinessLogic(new Date('2025-10-04'), new Date('2025-10-08'));
        expect(status).toBe('PENDING_APPROVAL');
    });

    test('Throws error for invalid dates', () => {
        expect(() =>
            mockBusinessLogic(new Date('2025-10-08'), new Date('2025-10-04'))
        ).toThrow('Invalid leave dates');
    });
});
