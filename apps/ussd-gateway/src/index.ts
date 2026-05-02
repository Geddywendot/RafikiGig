import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { UserRegistration } from '@rafikigig/shared';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3001;

// Mock database for sessions
const sessions: Record<string, any> = {};

app.post('/ussd', (req: Request, res: Response) => {
  const { sessionId, serviceCode, phoneNumber, text } = req.body;

  let response = '';
  
  if (text === '') {
    // Initial request
    response = `CON Welcome to RafikiGig Trust Ledger.
1. Register
2. Check Status`;
  } else if (text === '1') {
    // Registration started
    response = `CON Please enter your National ID number:`;
  } else if (text.startsWith('1*') && text.split('*').length === 2) {
    // National ID entered, asking for PIN
    response = `CON Create a 4-digit PIN for your Trust Ledger:`;
  } else if (text.startsWith('1*') && text.split('*').length === 3) {
    // PIN entered, completing registration
    const parts = text.split('*');
    const nationalId = parts[1];
    const pin = parts[2];

    if (pin.length !== 4) {
      response = `END Invalid PIN. Please use exactly 4 digits.`;
    } else {
      const userReq: UserRegistration = {
        phoneNumber,
        nationalId,
        pin,
      };

      // Mock save logic
      console.log('User registered on Trust Ledger:', userReq);

      response = `END Registration successful! Your Trust Ledger profile is created for National ID: ${nationalId}.`;
    }
  } else if (text === '2') {
    response = `END Your Trust Ledger score is currently pending validation.`;
  } else {
    response = `END Invalid input. Please try again.`;
  }

  res.set('Content-Type', 'text/plain');
  res.send(response);
});

app.listen(PORT, () => {
  console.log(`USSD Gateway running on port ${PORT}`);
});
