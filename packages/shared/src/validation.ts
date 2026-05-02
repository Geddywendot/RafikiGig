import { z } from 'zod';

// Validates USSD Input: Must be numeric, exactly the expected length for ID/Phone.
export const UssdInputSchema = z.object({
  idNumber: z.string({
    required_error: "ID number is required",
    invalid_type_error: "ID number must be a string",
  }).regex(/^\d{8,9}$/, "ID must be exactly 8 or 9 digits"),
  phoneNumber: z.string({
    required_error: "Phone number is required",
    invalid_type_error: "Phone number must be a string",
  }).regex(/^254\d{9}$/, "Phone number must be in format 254XXXXXXXXX"),
});

// Validates M-Pesa Callback: Match the exact structure of the Daraja API response.
export const MpesaCallbackSchema = z.object({
  TransactionAmount: z.number({
    required_error: "Transaction amount is required",
    invalid_type_error: "Transaction amount must be a number",
  }).positive("Transaction amount must be positive"),
  MpesaReceiptNumber: z.string({
    required_error: "M-Pesa receipt number is required",
    invalid_type_error: "M-Pesa receipt number must be a string",
  }).min(10, "Receipt number must be at least 10 characters").max(15, "Receipt number must be at most 15 characters").regex(/^[A-Z0-9]+$/, "Receipt number can only contain uppercase letters and numbers"),
  PhoneNumber: z.string({
    required_error: "Phone number is required",
    invalid_type_error: "Phone number must be a string",
  }).length(12, "Phone number must be exactly 12 characters"), // Format: 254XXXXXXXXX
});

// Validates Trust Update: Ensure only the system (not the user) can trigger a score increase.
export const TrustUpdateSchema = z.object({
  userId: z.string({
    required_error: "User ID is required",
    invalid_type_error: "User ID must be a string",
  }).uuid("User ID must be a valid UUID"),
  scoreIncrement: z.number({
    required_error: "Score increment is required",
    invalid_type_error: "Score increment must be a number",
  }).int("Score increment must be an integer").positive("Score increment must be positive"),
  triggeredBy: z.literal("SYSTEM", {
    required_error: "Trigger source is required",
    invalid_type_error: "Trigger source must be the literal 'SYSTEM'",
  }), // Ensures only system can trigger
});
