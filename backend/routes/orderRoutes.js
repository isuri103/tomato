const express = require('express')
const router = express.Router()
const twilio = require('twilio')
const nodemailer = require('nodemailer')

// Initialize Twilio client
const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER

let twilioClient = null

if (accountSid && authToken && twilioPhoneNumber) {
  twilioClient = twilio(accountSid, authToken)
  console.log('Twilio client initialized successfully')
} else {
  console.warn('Twilio credentials not found in .env file - SMS sending will be disabled')
}

// Initialize Email transporter
let emailTransporter = null

if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  emailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
  console.log('Email transporter initialized successfully')
} else {
  console.warn('Email credentials not found in .env file - Email sending will be disabled')
}

// SMS sending function using Twilio
const sendSMS = async (phoneNumber, message) => {
  if (!twilioClient) {
    console.log('Twilio not configured - Mock SMS to ' + phoneNumber + ': ' + message)
    return Promise.resolve({ success: true, message: 'Mock SMS sent (Twilio not configured)' })
  }

  try {
    const result = await twilioClient.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to: phoneNumber
    })
    console.log('SMS sent successfully to', phoneNumber, 'SID:', result.sid)
    return { success: true, messageSid: result.sid, message: 'SMS sent successfully' }
  } catch (error) {
    console.error('Error sending SMS:', error.message)
    return { success: false, message: 'Failed to send SMS: ' + error.message }
  }
}

// Email sending function using Nodemailer
const sendEmailConfirmation = async (email, orderDetails) => {
  if (!emailTransporter) {
    console.log('Email not configured - Mock email to ' + email)
    return Promise.resolve({ success: true, message: 'Mock email sent (Email not configured)' })
  }

  try {
    const { firstName, lastName, total, city, items } = orderDetails
    
    // Create HTML email template
    const itemsHTML = items.map(item => 
      `<tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.foodName}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">x${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">Rs ${(item.price * item.quantity).toFixed(2)}</td>
      </tr>`
    ).join('')

    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #e67e22; color: white; padding: 20px; text-align: center; border-radius: 5px; }
          .content { padding: 20px; background-color: #f9f9f9; margin-top: 20px; border-radius: 5px; }
          .order-details { margin: 20px 0; }
          table { width: 100%; border-collapse: collapse; }
          .total { font-size: 18px; font-weight: bold; margin-top: 20px; padding: 15px; background-color: #FFE8CC; border-radius: 5px; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Order Confirmed! 🎉</h1>
          </div>
          
          <div class="content">
            <p>Hi ${firstName},</p>
            <p>Thank you for your order! We're preparing your food and will deliver it shortly.</p>
            
            <div class="order-details">
              <h3>Order Details:</h3>
              <table>
                <thead>
                  <tr style="background-color: #eee;">
                    <th style="padding: 10px; text-align: left;">Item</th>
                    <th style="padding: 10px;">Qty</th>
                    <th style="padding: 10px; text-align: right;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHTML}
                  <tr style="background-color: #f0f0f0; font-weight: bold;">
                    <td colspan="2" style="padding: 10px;">Delivery Fee</td>
                    <td style="padding: 10px; text-align: right;">Rs 200.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div class="total">
              Order Total: Rs ${total.toFixed(2)}
            </div>
            
            <p><strong>Delivery Location:</strong> ${city}</p>
            <p>You will receive an SMS shortly with delivery updates.</p>
            
            <p>Thank you for ordering with us!</p>
          </div>
          
          <div class="footer">
            <p>© 2026 Zomato. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Order Confirmation - Rs ${total.toFixed(2)}`,
      html: emailHTML
    }

    const result = await emailTransporter.sendMail(mailOptions)
    console.log('Email sent successfully to', email, 'MessageID:', result.messageId)
    return { success: true, messageId: result.messageId, message: 'Email sent successfully' }
  } catch (error) {
    console.error('Error sending email:', error.message)
    return { success: false, message: 'Failed to send email: ' + error.message }
  }
}

// Place order and send confirmation SMS
router.post('/place-order', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, street, city, state, zipCode, country, cart, total } = req.body

    // Validate required fields
    if (!phone || !firstName || !lastName || !cart) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    // Format phone number (add country code if not present)
    let formattedPhone = phone
    if (!phone.startsWith('+')) {
      // Check if it's a 10-digit Indian number or other format
      if (phone.length === 10) {
        formattedPhone = '+91' + phone // India country code
      } else {
        formattedPhone = '+92' + phone // Pakistan country code as fallback
      }
    }

    console.log('Processing order for:', firstName, 'Phone:', formattedPhone)

    // Create SMS message
    const message = `Dear ${firstName}, your delivery has been confirmed! Order total: Rs.${total}. Your food will be delivered to ${street}, ${city} shortly. Thank you for ordering!`

    // Send SMS
    const smsResult = await sendSMS(formattedPhone, message)

    console.log('SMS Result:', smsResult)

    // Prepare order details for email
    const orderDetails = {
      firstName,
      lastName,
      total,
      city,
      items: cart
    }

    // Send Email confirmation
    const emailResult = await sendEmailConfirmation(email, orderDetails)

    console.log('Email Result:', emailResult)

    // Save order to database (optional - requires Order model)
    // const order = new Order({ firstName, lastName, email, phone, street, city, state, zipCode, country, cart, total })
    // await order.save()

    res.json({ 
      success: true, 
      message: 'Order confirmed, SMS and email sent successfully',
      smsStatus: smsResult,
      emailStatus: emailResult,
      orderDetails: { firstName, lastName, email, phone: formattedPhone, city, total }
    })
  } catch (error) {
    console.error('Error placing order:', error)
    res.status(500).json({ message: 'Error placing order', error: error.message })
  }
})

module.exports = router
