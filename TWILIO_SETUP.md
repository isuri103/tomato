# Twilio SMS Setup Guide

## To Enable Real SMS Sending

### Step 1: Get Twilio Credentials
1. Go to https://www.twilio.com/console
2. Sign up for a free Twilio account (you'll get a trial balance of $15)
3. Once logged in, go to the Console Dashboard
4. You'll see your:
   - **ACCOUNT SID** (copy this)
   - **AUTH TOKEN** (copy this)

### Step 2: Get a Twilio Phone Number
1. In the Twilio Console, go to Phone Numbers > Manage > Active Numbers
2. Click "Buy a Phone Number" 
3. Choose your country and area code
4. Complete the purchase (free trial account gets this for testing)
5. Copy the phone number (format: +1234567890)

### Step 3: Update .env File
Edit `c:\Users\ISURI\Desktop\zomoto\backend\.env`:

```
mongodb+srv://weerasingheisuri1_db_user:<RmmS17UyynPLgRm8>@cluster0.xrvjxql.mongodb.net/?appName=Cluster0
PORT=3001
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

Replace:
- `TWILIO_ACCOUNT_SID` with your Account SID from Twilio Console
- `TWILIO_AUTH_TOKEN` with your Auth Token from Twilio Console
- `TWILIO_PHONE_NUMBER` with your Twilio phone number (with +country code)

### Step 4: Test SMS Sending
1. Make sure backend is running: `npm run dev`
2. Go through the checkout flow:
   - Fill delivery form → Click "Proceed to Payment"
   - Fill card details → Click "Pay"
3. Check backend console for:
   - "SMS sent successfully to +91XXXXXXXXXX SID: SM1234567890abcdef"
4. Check your phone - you should receive the SMS!

### How It Works
- User enters phone number in checkout (10 digits for India)
- Backend automatically adds +91 country code
- Twilio sends SMS to the formatted number
- Response shows SMS SID if successful

### Current Status
✅ Twilio package installed
✅ orderRoutes.js configured to use Twilio
✅ .env file prepared with Twilio placeholders

**Next: Add your Twilio credentials to .env and test!**

### Troubleshooting
- **No SMS received?** Check that Twilio credentials are correct in .env
- **Twilio error?** Backend console will show exact error message
- **Phone number format?** Make sure phone is 10 digits (without +91)
- **Trial account limitations?** Verify recipient phone is added to Verified Caller IDs in Twilio Console

