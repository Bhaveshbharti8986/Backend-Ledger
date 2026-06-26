
function congratulationtHtml(username){
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Registration Successful</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: #f0f4f8;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 40px auto;
                background: #ffffff;
                border-radius: 12px;
                box-shadow: 0 6px 18px rgba(0,0,0,0.1);
                overflow: hidden;
            }
            .header {
                background: #2d89ef;
                color: #fff;
                text-align: center;
                padding: 25px 20px;
            }
            .header h1 {
                margin: 0;
                font-size: 26px;
                font-weight: bold;
            }
            .content {
                padding: 30px;
                text-align: center;
                color: #333;
            }
            .content h2 {
                color: #2d89ef;
                margin-bottom: 15px;
            }
            .content p {
                font-size: 16px;
                line-height: 1.6;
                margin-bottom: 20px;
            }
            .highlight {
                background: #f0f8ff;
                border-left: 4px solid #2d89ef;
                padding: 12px;
                margin: 20px 0;
                font-size: 15px;
                color: #444;
            }
            .footer {
                background: #f9f9f9;
                text-align: center;
                padding: 15px;
                font-size: 13px;
                color: #777;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 Registration Successful</h1>
            </div>
            <div class="content">
                <h2>Welcome to Backend-Ledger, ${username}!</h2>
                <p>Your account has been successfully created. You now have access to our full‑fledged banking system with:</p>
                <div class="highlight">
                    • Secure transactions<br>
                    • Ledger management<br>
                    • Automated email notifications<br>
                    • Robust authentication (Node.js, Express.js, MongoDB, JWT, Resend)
                </div>
                <p>We are excited to have you onboard. Start exploring and manage your finances with confidence.</p>
            </div>
            <div class="footer">
                &copy; ${new Date().getFullYear()} Backend-Ledger. All rights reserved.
            </div>
        </div>
    </body>
    </html>
    `;
}
function otpHtml(otp, username) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Email Verification - OTP</title>
    <style>
      body {
        font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        background-color: #f3f4f6;
        margin: 0;
        padding: 0;
        color: #1f2937;
      }
      .container {
        max-width: 520px;
        margin: 40px auto;
        background: #ffffff;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.08);
        padding: 40px 30px;
        text-align: center;
      }
      h2 {
        font-size: 22px;
        color: #2563eb;
        margin-bottom: 20px;
      }
      .otp {
        font-size: 42px;
        font-weight: bold;
        color: #dc2626;
        letter-spacing: 8px;
        margin: 25px 0;
      }
      .info {
        font-size: 15px;
        color: #4b5563;
        margin-top: 12px;
        line-height: 1.6;
      }
      .meta {
        background: #f9fafb;
        border-left: 4px solid #2563eb;
        padding: 12px;
        margin: 20px 0;
        font-size: 14px;
        color: #374151;
        text-align: left;
      }
      .footer {
        background: #f9fafb;
        border-top: 1px solid #e5e7eb;
        padding: 20px;
        font-size: 13px;
        color: #6b7280;
        text-align: center;
      }
      .footer a {
        color: #2563eb;
        text-decoration: none;
        margin: 0 8px;
      }
      .footer a:hover {
        text-decoration: underline;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>🔐 Email Verification</h2>
      <p>Hello ${username},</p>
      <p>Please use the following One-Time Password (OTP) to complete your verification:</p>
      <div class="otp">${otp}</div>
      <p class="info">This code will expire in <strong>5 minutes</strong>. Do not share it with anyone.</p>

      <div class="footer">
        &copy; ${new Date().getFullYear()} Backend-Ledger. All rights reserved.<br>
        <a href="https://backend-ledger.com/help">Help Center</a> | 
        <a href="https://backend-ledger.com/security">Security Policy</a> | 
        <a href="https://backend-ledger.com/contact">Contact Support</a>
      </div>
    </div>
  </body>
  </html>
  `;
}

module.exports = otpHtml;



module.exports = {
  congratulationtHtml,
  otpHtml
};
