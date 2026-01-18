import amqp from 'amqplib';

let connection: amqp.Connection;
let channel: amqp.Channel;

export const initQueue = async () => {
    const url = process.env.RABBITMQ_URL || 'amqp://localhost';
    try {
        connection = await amqp.connect(url);
        channel = await connection.createChannel();
        console.log('Successfully connected to RabbitMQ');
    } catch (error) {
        console.error('Error connecting to RabbitMQ:', error);
    }
};

export const publishEvent = async (queue: string, message: any) => {
    if (!channel) return;
    await channel.assertQueue(queue, { durable: true });
    channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
};
