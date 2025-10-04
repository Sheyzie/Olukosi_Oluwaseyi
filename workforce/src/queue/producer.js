const amqp = require('amqplib')
const { RABBITMQ_URL } = require('../config/settings')
const { v4: uuidv4 } = require('uuid')


let channel;

async function init() {
    if (channel) return channel;
    const conn = await amqp.connect(RABBITMQ_URL)
    channel = await conn.createChannel()

    await channel.assertExchange('leave_exchange', 'topic', { durable: true });
    return channel;
}

async function publishLeaveRequested(payload) {

    await init();

    const messageId = uuidv4()

    const buf = Buffer.from(JSON.stringify(payload))

    channel.publish('leave_exchange', 'leave.requested', buf, {
        persistent: true,
        messageId
    });

    return messageId;
}

module.exports = { publishLeaveRequested, init };
