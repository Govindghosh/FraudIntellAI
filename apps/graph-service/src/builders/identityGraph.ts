import { GraphClient } from '../graphClient';

export class IdentityGraphBuilder {
    static async linkByIP(userId: string, ip: string) {
        const query = `
      MERGE (u:User {id: $userId})
      MERGE (i:IP {address: $ip})
      MERGE (u)-[r:USED_IP]->(i)
      SET r.lastSeen = datetime()
    `;
        await GraphClient.getInstance().runQuery(query, { userId, ip });
    }

    static async linkByDevice(userId: string, deviceId: string) {
        const query = `
      MERGE (u:User {id: $userId})
      MERGE (d:Device {id: $deviceId})
      MERGE (u)-[r:USED_DEVICE]->(d)
      SET r.lastSeen = datetime()
    `;
        await GraphClient.getInstance().runQuery(query, { userId, deviceId });
    }

    static async linkTransaction(senderId: string, receiverId: string, amount: number) {
        const query = `
      MERGE (s:User {id: $senderId})
      MERGE (r:User {id: $receiverId})
      CREATE (s)-[t:TRANSFERRED {amount: $amount, timestamp: datetime()}]->(r)
    `;
        await GraphClient.getInstance().runQuery(query, { senderId, receiverId, amount });
    }
}
