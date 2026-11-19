import amqp from 'amqplib';

const QUEUE = 'applications';

class Producer {
  constructor() {
    this._connection = null;
    this._channel = null;
  }

  async connect() {
    if (this._channel) return;

    this._connection = await amqp.connect(process.env.RABBITMQ_SERVER);

    this._channel = await this._connection.createConfirmChannel();

    await this._channel.assertQueue(QUEUE, {
      durable: true,
    });
  }

  async sendMessage(applicationId) {
    await this.connect();

    const message = {
      application_id: applicationId,
    };

    this._channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });

    await this._channel.waitForConfirms();
  }
}

export default new Producer();
