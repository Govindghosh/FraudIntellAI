import { GraphClient } from '../graphClient';

export class RingDetector {
    /**
     * Detects users sharing multiple identifiers (IP + Device)
     */
    static async detectSharedInfrastructureRings() {
        const query = `
      MATCH (u1:User)-[:USED_DEVICE|USED_IP]->(n)<-[:USED_DEVICE|USED_IP]-(u2:User)
      WHERE u1.id < u2.id
      WITH u1, u2, count(n) as sharedNodes
      WHERE sharedNodes > 1
      RETURN u1.id, u2.id, sharedNodes
    `;
        return await GraphClient.getInstance().runQuery(query);
    }

    /**
     * Detects circular money movement (A -> B -> C -> A)
     */
    static async detectCircularTransactions(depth: number = 3) {
        const query = `
      MATCH path = (u:User)-[:TRANSFERRED*2..${depth}]->(u)
      RETURN path
    `;
        return await GraphClient.getInstance().runQuery(query);
    }

    /**
     * Detects Mule Chains (High frequency pass-through)
     */
    static async detectMuleChains() {
        const query = `
      MATCH (in)-[t1:TRANSFERRED]->(m:User)-[t2:TRANSFERRED]->(out)
      WHERE duration.between(t1.timestamp, t2.timestamp).seconds < 3600
      RETURN m.id as muleCandidate, count(*) as velocity
      ORDER BY velocity DESC
    `;
        return await GraphClient.getInstance().runQuery(query);
    }
}
