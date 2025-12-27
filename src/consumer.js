require('dotenv').config();

const amqp = require('amqplib');
const ExportService = require('./services/ExportService');
const MailService = require('./services/MailService');
const config = require('./config/config');

const init = async() => {
  const exportService = new ExportService();
  const mailService = new MailService();

  const connection = await amqp.connect(config.rabbitmq.server);
  const channel = await connection.createChannel();

  const queueName = 'export:playlist';

  await channel.assertQueue(queueName, {
    durable: true,
  });

  channel.consume(queueName, async(message) => {
    try {
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());

      const playlist = await exportService.getPlaylistById(playlistId);
      const result = await mailService.sendEmail(targetEmail, JSON.stringify(playlist, null, 2));
      console.log('Email berhasil dikirim:', result);
      channel.ack(message);
    } catch (error) {
      console.error('Gagal mengirim email:', error.message);
      channel.ack(message);
    }
  });

  console.log('Consumer siap dan menunggu pesan...');
};

init();
