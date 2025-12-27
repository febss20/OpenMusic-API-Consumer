const nodemailer = require('nodemailer');
const config = require('../config/config');

class MailService {
  constructor() {
    console.log('Mail Configuration Debug:');
    console.log('Host:', config.mail.host);
    console.log('Port:', config.mail.port);
    console.log('User:', config.mail.auth.user);
    console.log('Password type:', typeof config.mail.auth.pass);
    console.log('Password length:', config.mail.auth.pass ? config.mail.auth.pass.length : 0);
    console.log('Password (masked):', config.mail.auth.pass ? '*'.repeat(config.mail.auth.pass.length) : 'undefined');

    this._transporter = nodemailer.createTransport({
      host: config.mail.host,
      port: config.mail.port,
      secure: true,
      auth: {
        user: config.mail.auth.user,
        pass: String(config.mail.auth.pass || ''),
      },
    });
  }

  sendEmail(targetEmail, content) {
    const message = {
      from: 'OpenMusic Apps',
      to: targetEmail,
      subject: 'Ekspor Playlist',
      text: 'Terlampir hasil dari ekspor playlist',
      attachments: [
        {
          filename: 'playlist.json',
          content,
        },
      ],
    };

    return this._transporter.sendMail(message);
  }
}

module.exports = MailService;
