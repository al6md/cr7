import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from ai.transformer.embeddings import generate_embedding

class InferenceEngine:
    def __init__(self):
        pass

    def compute_similarity(self, target_vector: list, candidate_vectors: list) -> list:
        if not candidate_vectors or not target_vector:
            return []
        target = np.array(target_vector).reshape(1, -1)
        candidates = np.array(candidate_vectors)
        scores = cosine_similarity(target, candidates)
        return scores[0].tolist()
