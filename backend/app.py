from flask import Flask, request, jsonify
from flask_cors import CORS
from sentence_transformers import SentenceTransformer, util
from dataset import MEME_DATASET
import torch

app = Flask(__name__)
CORS(app)

# Load the model (all-MiniLM-L6-v2 is fast and lightweight)
print("Loading Transformer model...")
model = SentenceTransformer('all-MiniLM-L6-v2')

# Pre-calculate embeddings for all memes in the dataset
print("Generating dataset embeddings...")
meme_texts = [meme['text'] for meme in MEME_DATASET]
meme_embeddings = model.encode(meme_texts, convert_to_tensor=True)

@app.route('/search', methods=['POST'])
def search():
    data = request.json
    query = data.get('query', '')
    
    if not query:
        return jsonify({"error": "No query provided"}), 400

    # 1. Tokenization logic visualization (simulated via transformer tokenizer)
    tokenizer = model.tokenizer
    tokens = tokenizer.tokenize(query)
    token_ids = tokenizer.convert_tokens_to_ids(tokens)
    token_count = len(token_ids)
    
    # 2. Generate Embedding for the query
    query_embedding = model.encode(query, convert_to_tensor=True)
    
    # 3. Semantic Similarity Search (Cosine Similarity)
    cosine_scores = util.cos_sim(query_embedding, meme_embeddings)[0]
    
    # 4. Get Top 5 Results
    top_results_indices = torch.topk(cosine_scores, k=min(5, len(MEME_DATASET))).indices.tolist()
    
    results = []
    for idx in top_results_indices:
        meme = MEME_DATASET[idx].copy()
        meme['score'] = float(cosine_scores[idx])
        results.append(meme)

    # 5. Build Response with AI processing metadata
    response = {
        "query": query,
        "ai_processing": {
            "tokens": tokens,
            "token_ids": token_ids,
            "token_count": token_count,
            "model_name": "all-MiniLM-L6-v2",
            "search_type": "Cosine Similarity",
            "dimensionality": query_embedding.shape[0]
        },
        "results": results
    }
    
    return jsonify(response)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "model": "all-MiniLM-L6-v2 loaded"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
