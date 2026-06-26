
const { Resend } = require('resend');
const config=require("../Config/config");
const {congratulationtHtml, otpHtml} = require('../Utils/html.utils'); 


const resend = new Resend(config.RESEND_API_KEY);

async function sendRegistrationEmail(toEmail, username) {
  try {
    const response = await resend.emails.send({
     from: 'Backend-Ledger <no-reply@email.newevents.store>',
      to: toEmail,
      subject: '🎉 Welcome to Backend-Ledger!',
      html: congratulationtHtml(username), 
    });

    console.log('Email sent successfully:', response);
    return response;
  } catch (error) {
    console.error('Email sending failed:', error);
    throw new Error('Registration email could not be sent');
  }
}

async function sendOtpEmail(toEmail, otp, username) {
  try {
    const response = await resend.emails.send({
     from: 'Backend-Ledger <no-reply@email.newevents.store>',
      to: toEmail,
      subject: '🔑 OTP Verification - Backend-Ledger',
      html: otpHtml(otp, username), 
    });

    console.log('Email sent successfully:', response);
    return response;
  } catch (error) {
    console.error('Email sending failed:', error);
    throw new Error('OTP email could not be sent');
  }
}
module.exports = {
  sendRegistrationEmail,
  sendOtpEmail,
};
