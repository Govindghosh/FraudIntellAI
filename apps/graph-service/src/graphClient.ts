import neo4j, { Driver, Session } from 'neo4j-driver';

export class GraphClient {
    private static instance: GraphClient;
    private driver: Driver;

    private constructor() {
        this.driver = neo4j.driver(
            process.env.NEO4J_URI || 'bolt://localhost:7687',
            neo4j.auth.basic(
                process.env.NEO4J_USER || 'neo4j',
                process.env.NEO4J_PASSWORD || 'password'
            )
        );
    }

    public static getInstance(): GraphClient {
        if (!GraphClient.instance) {
            GraphClient.instance = new GraphClient();
        }
        return GraphClient.instance;
    }

    async runQuery(query: string, params: any = {}): Promise<any> {
        const session: Session = this.driver.session();
        try {
            const result = await session.run(query, params);
            return result;
        } finally {
            await session.close();
        }
    }

    async close() {
        await this.driver.close();
    }
}
