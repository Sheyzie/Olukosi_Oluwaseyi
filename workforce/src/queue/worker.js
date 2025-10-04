const amqp = require('amqplib');
const sequelize = require('../db');
const { RABBITMQ_URL } = require('../config');
const LeaveRequest = require('../models/leaveRequest');
const Processed = require('../models/processedMessage');
const { exponentialBackoff } = require('../utils/retryStrategies');


async function startWorker() {
    const conn = await amqp.connect(RABBITMQ_URL);
    const ch = await conn.createChannel();
    const q = 'leave_requests_queue';

    await ch.assertExchange('leave_exchange', 'topic', { durable: true });
    await ch.assertQueue(q, {
        durable: true,
        deadLetterExchange: 'dlx'
    });

    await ch.bindQueue(q, 'leave_exchange', 'leave.requested');

    ch.consume(q, async (msg) => {
        if (!msg) return;
        
        const messageId = msg.properties.messageId;
        
        try {
            // Idempotency check
            const existing = await Processed.findByPk(messageId);
            if (existing) {
                ch.ack(msg);
                return;
            }

            const payload = JSON.parse(msg.content.toString());
            
            // Business rule: compute days
            const start = new Date(payload.startDate);
            const end = new Date(payload.endDate);
            const diffDays = Math.floor((end - start) / (24*3600*1000)) + 1;

            let newStatus = 'PENDING_APPROVAL';
            if (diffDays <= 2) newStatus = 'APPROVED';

            // Transactionally update leave request
            await sequelize.transaction(async (t) => {
                await LeaveRequest.update({ status: newStatus }, { where: { id: payload.leaveId }, transaction: t });
                await Processed.create({ message_id: messageId, result: newStatus }, { transaction: t });
            });

            ch.ack(msg);
        } 
        
        catch (error) {
        console.error('Worker error', error);
        
        // implement retry policy (simple exponential backoff on requeue)
        const headers = msg.properties.headers || {};
        const retryCount = (headers['x-retries'] || 0);
        
        if (retryCount < 5) {
            const delay = exponentialBackoff(retryCount); // e.g. 1000 * 2^retryCount
            
            setTimeout(() => {
                ch.publish('leave_exchange', 'leave.requested', msg.content, {
                    messageId,
                    headers: { 'x-retries': retryCount + 1 },
                    persistent: true
                });

                ch.ack(msg);

            }, delay);
            
        } else {
            // let message go to dead letter (nack without requeue)
            ch.nack(msg, false, false);
        }
        }
    }, { noAck: false });
}

module.exports = { startWorker };
