# 🌊 System Flows: Fraud Intelligence AI

This document outlines the operational lifecycle of the system from two perspectives: the **End-User** (leaving fingerprints) and the **Fraud Analyst/Admin** (detecting rings).

---

## 1. End-User Flow (Invisible Detection)
*How the system silently profiles and protects the platform.*

1.  **Platform Interaction**: 
    -   The user performs an action on the client platform (e.g., Login, create a Listing, or start a Chat).
2.  **Biometric Capture**: 
    -   The frontend SDK (integrated into the client app) captures background telemetry: IP, Device ID, Typing Rhythm, and Click Velocity.
3.  **Event Ingestion**: 
    -   The client platform sends a `RawEvent` to the **API Gateway**.
    -   Gateway routes it to the **Ingestion Service**.
4.  **Feature Logic**:
    -   The **Feature Engine** calculates behavioral consistency. 
    -   *Example*: "Is the typing speed 90% similar to previous sessions?"
5.  **Graph Linking**:
    -   The **Graph Service** checks for multi-account associations.
    -   *Example*: "Does this new account share the same MAC address as a previously banned scammer?"
6.  **Real-time Scoring**:
    -   The **Risk Engine** combines Behavior + Graph + Transaction history.
    -   It returns a `RiskScore` (0-100) instantly.
7.  **Enforcement**:
    -   If Score > 85, the API Gateway sends a **BLOCK** instruction to the platform.
    -   If Score 40-85, the user is **FLAGGED** for manual review or secondary KYC.

---

## 2. Admin Flow (Fraud Command & Control)
*How analysts visualize and neutralize organized fraud rings.*

1.  **Dashboard Entry**: 
    -   The Admin logs into the **FraudIntell AI Dashboard**.
2.  **Global Monitoring**:
    -   Observes the **Global Risk Index** and **Network Propagation** charts.
    -   Checks the **Threat Intelligence** feed for incoming alerts.
3.  **Ring Discovery**:
    -   A "Suspicious Ring Detected" alert appears in the feed (triggered by Graph Service).
4.  **Deep Dive (Network View)**:
    -   The Admin switches to the **Network Tab**.
    -   Visualizes the fraud cluster: Accounts A, B, and C are linked by a shared "Mule Wallet" and the same IP in a different country.
5.  **Evidence Review**:
    -   Admin views the **Behavioral DNA** reports for the cluster nodes.
    -   Sees that all 3 accounts have identical typing rhythms (suggesting a single operator).
6.  **Action & Learning**:
    -   Admin clicks **Isolate** or **Block Cluster**.
    -   The system marks these nodes as "CONFIRMED_FRAUD".
7.  **Model Evolution**:
    -   The **Risk Engine** uses this confirmation to update its weights, making the "Ring Membership" detection stricter for future similar patterns.

---

## 3. High-Level Summary Matrix

| Phase | User Experience | Admin Visibility | AI Logic |
| :--- | :--- | :--- | :--- |
| **Ingestion** | Zero friction | Live bandwidth stats | Normalization |
| **Analysis** | Transparent | Anomaly highlights | Behavioral Vectors |
| **Detection** | Unaware | Graph cluster view | Ring Scoping |
| **Action** | Blocked/Holding | Audit logs updated | Dynamic Weighting |
