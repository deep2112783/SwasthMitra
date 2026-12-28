const twilio = require('twilio');
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Get sender number (handle with or without whatsapp: prefix)
let fromNumber = process.env.TWILIO_PHONE_NUMBER || '';
if (!fromNumber.startsWith('whatsapp:') && fromNumber) {
    fromNumber = `whatsapp:${fromNumber}`;
}

// Your verified number for testing (ensure this is sandboxed/verified)
const toNumber = 'whatsapp:+919392265089'; 

console.log('--- Twilio WhatsApp Configuration Check ---');
console.log(`SID: ${accountSid ? 'Present' : 'Missing'}`);
console.log(`Token: ${authToken ? 'Present' : 'Missing'}`);
console.log(`From Number: ${fromNumber}`);
console.log(`To Number (Hardcoded for Test): ${toNumber}`);
console.log('-------------------------------------------');

if (!process.env.TWILIO_PHONE_NUMBER) {
  console.error('ERROR: TWILIO_PHONE_NUMBER is missing in .env');
  process.exit(1);
}

console.log('Attempting to send test WhatsApp message...');

client.messages
  .create({
    body: 'Test WhatsApp message from SwasthMithra Debugger',
    from: fromNumber,
    to: toNumber
  })
  .then(message => console.log(`SUCCESS! WhatsApp Sent. SID: ${message.sid}`))
  .catch(error => {
    console.error('FAILED to send WhatsApp:');
    console.error(`Code: ${error.code}`);
    console.error(`Message: ${error.message}`);
    
    if (error.code === 63015) {
        console.log('\n--> FIX: The "To" number has passed the 24-hour window or is not joined to sandbox.');
        console.log('    Ask the recipient to reply to your sandbox number to re-open the window.');
    } else if (error.code === 21211) {
      console.log('\n--> FIX: The "From" number is invalid. Ensure TWILIO_PHONE_NUMBER in .env is correct.');
    } else if (error.code === 20003) {
      console.log('\n--> FIX: Account SID or Auth Token is incorrect.');
    }
  });
