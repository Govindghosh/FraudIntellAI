# FraudIntell AI

Enterprise-grade AI Financial Fraud Intelligence Network to detect coordinated fraud across users, accounts, devices, transactions and behavior BEFORE money is lost.

> [**Why Use FraudIntell AI? (7 Languages)**](./WHY_USE.md) | [**Pros & Cons (7 Languages)**](./PROS_CONS.md) | [**View Full System Flows**](./SYSTEM_FLOWS.md)

## Architecture

### Apps
- **api-gateway**: Node main entry (auth, routes, clients)
- **ingestion-service**: Event logger & queue processor
- **risk-engine**: Python ML scoring service
- **graph-service**: Graph builder & relationship engine

### Packages
- **database**: Mongo models
- **graph-core**: Graph utilities
- **feature-engine**: Behavioral feature extraction
- **shared**: Types, constants

## Core Ideas
- **Identity Graph Builder**: Linking users via IP, device, payment patterns, etc.
- **Behavioral Fingerprinting**: Typing speed, timing patterns, device switching.
- **Transaction Flow Graph AI**: Tracking money movement (mule wallets, laundering).
- **Fraud Ring Detection**: Detecting organized fraud groups.
- **Risk Prediction Layer**: Predicting scam probability before trades.

## Data Points
- User layer (IP, fingerprints, session)
- Transaction layer (velocity, frequency)
- Behavior layer (typing patterns, chat style)
- Network layer (shared wallets, repeated pairs)

## Getting Started

### Prerequisites
- **Node.js**: v18+ 
- **Python**: v3.9+ (for Risk Engine)
- **MongoDB**: Atlas or local instance
- **Neo4j**: For graph analytics (optional for basic features)

### Installation

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Setup environment variables:
   Create a `.env` file in the root and in each app directory following the provided templates.

### Running the System

You can start all services simultaneously using the orchestration script:

```bash
python scripts/start_all.py
```

#### Individual Service Commands

| Service | Directory | Command |
| :--- | :--- | :--- |
| **API Gateway** | `apps/api-gateway` | `npm run dev` |
| **Ingestion** | `apps/ingestion-service` | `npm run dev` |
| **Risk Engine** | `apps/risk-engine` | `python src/api.py` |
| **Frontend** | `apps/frontend` | `npm run dev` |

## API Discovery
- **Frontend Dashboard**: `http://localhost:3000`
- **Gateway API**: `http://localhost:3000/api` (Proxied)
- **Risk Engine Health**: `http://localhost:8001/`

