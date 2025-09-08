const nodemailer = require("nodemailer");

async function main() {
  let testAccount = await nodemailer.createTestAccount();

  let transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });

  let info = await transporter.sendMail({
    from: '"Node.js Test" <test@example.com>',
    to: "destinataire@example.com",
    subject: "Test Nodemailer",
    text: "Bonjour ! Ceci est un email de test depuis Node.js",
    html: "<b>Bonjour ! Ceci est un email de test depuis Node.js</b>"
  });

  console.log("Message envoyé : %s", info.messageId);
  console.log("Voir l'email ici : %s", nodemailer.getTestMessageUrl(info));
}

main().catch(console.error);
