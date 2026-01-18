from anomaly import AnomalyDetector

class FraudScorer:
    def __init__(self):
        self.anomaly_detector = AnomalyDetector()

    def calculate_combined_risk(self, user_data: dict, graph_data: dict, behavior_data: dict) -> dict:
        """
        Combines multiple signals into a final risk score (0-100).
        """
        # 1. Behavior Signal (30%)
        behavior_score = behavior_data.get('deviation', 0) * 30
        
        # 2. Graph Signal (40%)
        # If user is part of a known fraud ring detected in Neo4j
        ring_score = 100 if graph_data.get('is_in_ring', False) else 0
        mule_score = 80 if graph_data.get('is_mule', False) else 0
        graph_total = (ring_score * 0.7 + mule_score * 0.3) * 0.4
        
        # 3. Transaction Signal (30%)
        transaction_risk = user_data.get('transaction_risk', 0) * 30
        
        final_score = behavior_score + graph_total + transaction_risk
        
        level = "LOW"
        if final_score > 85: level = "CRITICAL"
        elif final_score > 60: level = "HIGH"
        elif final_score > 30: level = "MEDIUM"

        # Suggested Action
        action = "ALLOW"
        if final_score > 85: action = "BLOCK"
        elif final_score > 60: action = "HOLD"
        elif final_score > 30: action = "FLAG"

        return {
            "score": round(final_score, 2),
            "level": level,
            "suggested_action": action,
            "factors": self.get_risk_factors(behavior_score, graph_total, transaction_risk)
        }

    def get_risk_factors(self, b, g, t):
        factors = []
        if b > 15: factors.append("Abnormal behavioral biometric pattern")
        if g > 20: factors.append("Significant network proximity to fraud rings")
        if t > 15: factors.append("High-velocity transaction pattern detected")
        return factors
