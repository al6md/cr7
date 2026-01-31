from sentence_transformers import SentenceTransformer
import numpy as np

MODEL_NAME = 'all-MiniLM-L6-v2'
model = SentenceTransformer(MODEL_NAME)

def generate_embedding(text: str) -> list:
    if not text:
        return []
    embedding = model.encode(text)
    return embedding.tolist()

def generate_batch_embeddings(texts: list) -> list:
    if not texts:
        return []
    embeddings = model.encode(texts)
    return embeddings.tolist()
