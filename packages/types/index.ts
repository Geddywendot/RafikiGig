export enum Role {
  WORKER = 'WORKER',
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN'
}

export enum EscrowStatus {
  LOCKED = 'LOCKED',
  RELEASED = 'RELEASED',
  DISPUTED = 'DISPUTED'
}

export interface User {
  id: string;
  nationalId: string; // Will be encrypted at rest
  phoneNumber: string; // Will be encrypted at rest
  role: Role;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Job {
  id: string;
  clientId: string;
  workerId?: string;
  title: string;
  description: string;
  amount: number;
  escrowStatus: EscrowStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionHistory {
  id: string;
  userId: string;
  jobId?: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  createdAt: Date;
}

export interface TrustScore {
  id: string;
  userId: string;
  score: number;
  completedJobs: number;
  disputedJobs: number;
  lastUpdated: Date;
}
