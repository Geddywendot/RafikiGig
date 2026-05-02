export interface UserRegistration {
  nationalId: string;
  pin: string;
  phoneNumber: string;
}

export interface TrustLedgerEntry {
  userId: string;
  score: number;
  verified: boolean;
}
