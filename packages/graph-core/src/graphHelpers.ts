export interface Node {
    id: string;
    type: string;
    properties: Record<string, any>;
}

export interface Edge {
    source: string;
    target: string;
    type: string;
    weight: number;
}

export class GraphAnalytics {
    static calculateSimilarity(nodeA: Node, nodeB: Node): number {
        // Basic Jaccard similarity or property matching
        let matches = 0;
        const propsA = Object.keys(nodeA.properties);
        const propsB = Object.keys(nodeB.properties);

        const common = propsA.filter(p => propsB.includes(p));
        common.forEach(p => {
            if (nodeA.properties[p] === nodeB.properties[p]) matches++;
        });

        return matches / Math.max(propsA.length, propsB.length, 1);
    }

    static findStrongLinks(edges: Edge[], threshold: number): Edge[] {
        return edges.filter(e => e.weight >= threshold);
    }
}
