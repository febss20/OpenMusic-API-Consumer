const config = {
  database: {
    user: process.env.PGUSER || 'postgres',
    host: process.env.PGHOST || 'localhost',
    database: process.env.PGDATABASE || 'openmusic',
    password: process.env.PGPASSWORD || '',
    port: process.env.PGPORT || 5432,
  },

  rabbitmq: {
    server: process.env.RABBITMQ_SERVER || 'amqp://guest:guest@127.0.0.1:5672',
  },

  mail: {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD || '',
    },
  },
};

module.exports = config;
