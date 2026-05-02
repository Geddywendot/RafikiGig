# RafikiGig - Specification Document

## I. Mission & Strategic Overview
**Mission**: Develop "Rafiki-Gig," a Trust-as-a-Service gig economy platform for Kenya. The goal is to provide a Unified Labor Ledger that bridges the digital divide between smartphone users and feature-phone users.
**Audience**: Kenyan gig workers (manual and professional) and SME clients. Accessibility is paramount; the system must support users with varying literacy levels.
**Place**: Region: Kenya. Financial integration: M-Pesa (Daraja API). Data Residency: AWS Cape Town.
**Safeguarding**: Strictly adhere to the Kenya Data Protection Act (2019). Implement PII encryption, audit logs for the Trust Ledger, and human-in-the-loop dispute resolution.

## II. Action & Functional Requirements
1. **Multi-Modal Access Layer**:
   - Next.js PWA: Build a responsive dashboard for clients and "Professional Tier" workers.
   - USSD Gateway: Implement a robust state-machine to handle sessions from Africa’s Talking. Flows include Registration, Job Posting, and Payment Confirmation.
   - SMS Engine: Build an automated notification service for job matches and "Reputation Nudges."
2. **Engineer the Intelligence Layer (AI Agents)**:
   - Skill Verifier: Integration for Computer Vision to analyze work evidence.
   - The Mediator: A specialized LLM agent to handle "First Responder" dispute resolution.
   - Explainability: An agent to translate complex trust scores into simple voice/text prompts in English, Swahili, and Sheng.
3. **Architect the Core Ledger**:
   - Fintech Gateway: Secure implementation of M-Pesa STK Push and B2C Payouts using an Escrow logic.
   - Trust Ledger: A PostgreSQL-backed immutable record for reputation and transactions.

## III. Information & Tech Stack
- **Frontend**: Next.js (React), Tailwind CSS (Current environment setup with Vite React for rapid PWA prototyping).
- **Backend**: Spring Boot (Core Services) or Next.js API Routes (Serverless).
- **Database**: PostgreSQL with encryption at rest.
- **Integrations**: Africa's Talking (USSD/SMS), Daraja API (M-Pesa), OpenAI/Anthropic (LLM).
- **Infrastructure**: Docker, SonarQube (Security scanning), JUnit (Testing).

## IV. Method & SDLC Guidelines
- **Methodology**: Follow a Modular/Microservices approach. Every API must be idempotent and rate-limited.
- **Security-by-Design**: Implement OAuth2/JWT and Zero-Trust identity verification.

## V. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    User ||--o{ Gig : "posts/works"
    User ||--o{ Review : "receives"
    User ||--o{ TrustScore : "has"
    User {
        uuid id PK
        string phone_number "Unique, M-Pesa mapped"
        string role "CLIENT, WORKER"
        boolean verified
        string tier "MANUAL, PROFESSIONAL"
    }
    Gig ||--o{ PaymentEscrow : "secured by"
    Gig {
        uuid id PK
        uuid client_id FK
        uuid worker_id FK
        string status "OPEN, IN_PROGRESS, DISPUTED, COMPLETED"
        decimal budget_kes
        string description
        string location
    }
    PaymentEscrow {
        uuid id PK
        uuid gig_id FK
        string status "HELD, RELEASED, REFUNDED"
        string mpesa_receipt_number
    }
    Review {
        uuid id PK
        uuid gig_id FK
        uuid reviewer_id FK
        int rating
        string comments
    }
    TrustScore {
        uuid id PK
        uuid user_id FK
        int current_score
        string last_update_reason
        datetime updated_at
    }
```
