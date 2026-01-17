# Email & SMS Setup Guide

## Email Configuration (Gmail)

### Step 1: Enable 2-Factor Authentication on Gmail
1. Go to https://myaccount.google.com/security
2. Click on "2-Step Verification" and complete the setup
3. You need this before creating an app password

### Step 2: Create App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer" (or your device)
3. Click "Generate"
4. Google will show a 16-character password - **copy this**

### Step 3: Update .env File
Edit `c:\Users\ISURI\Desktop\zomoto\backend\.env`:

```
mongodb+srv://weerasingheisuri1_db_user:<RmmS17UyynPLgRm8>@cluster0.xrvjxql.mongodb.net/?appName=Cluster0
PORT=3001
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_app_password
```

Replace:
- `EMAIL_USER` with your Gmail address (e.g., example@gmail.com)
- `EMAIL_PASS` with the 16-character password from Google (remove spaces)

### Step 4: Test Email Sending
1. Make sure backend is running: `npm run dev`
2. Complete checkout flow and click "Pay"
3. Check backend console for:
   - "Email sent successfully to user@gmail.com MessageID: ..."
4. Check the user's email inbox - should receive order confirmation with:
   - Order details table
   - Item list with quantities
   - Delivery fee
   - Total amount
   - Delivery location

## Email Features Included

✅ **HTML Email Template**
- Professional styling with order branding
- Order confirmation header
- Itemized order details table
- Total amount highlighted
- Delivery location info
- Thank you message

✅ **Dynamic Content**
- Customer name personalization
- Order items with quantities and prices
- Calculated totals
- Delivery city information
- SMS reminder notification

## Current Status

✅ Nodemailer installed
✅ Email sending function configured
✅ HTML email template created
✅ .env file prepared with email placeholders

**Next: Add your Gmail credentials to .env and test!**

## Troubleshooting

- **"Invalid login"?** Verify you're using the 16-character app password (not regular password)
- **Email not sent?** Check that Gmail 2FA is enabled and app password is correct
- **Wrong email format?** Use full Gmail address with @gmail.com
- **Email delays?** Gmail may take 1-2 minutes to deliver; check spam folder

## SMS + Email Together

When user clicks "Pay":
1. ✅ SMS sent to phone number with delivery confirmation
2. ✅ Email sent to email address with detailed order receipt
3. ✅ Order confirmation shows both delivery methods working
