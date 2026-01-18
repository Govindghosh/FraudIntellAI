import numpy as np

class AnomalyDetector:
    def __init__(self):
        # In a real system, you'd load a pre-trained Isolation Forest or similar
        pass

    def check_behavior_deviation(self, current_features, history_avg):
        """
        Calculates how much a user's current behavior deviates from their history.
        """
        if not history_avg:
            return 0.0
        
        # Simple Euclidean distance normalization
        dist = np.linalg.norm(np.array(list(current_features.values())) - np.array(list(history_avg.values())))
        return float(min(dist / 100.0, 1.0))

    def detect_velocity_anomaly(self, transaction_count, window_minutes):
        """
        Detects if too many transactions are happening in a short window.
        """
        rate = transaction_count / window_minutes
        if rate > 5: # 5 transactions per minute is suspicious
            return 0.8
        return 0.1
