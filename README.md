# 😂 MEMEMIND AI - Semantic Meme Engine

MEMEMIND AI is a modern semantic search application that finds memes based on meaning rather than just keywords. It uses the `all-MiniLM-L6-v2` transformer model to understand the context of your query.

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.8+
- Node.js 18+

### 2. Backend Setup (Flask + AI)
Open a terminal in the `backend` folder:
```bash
cd backend
pip install -r requirements.txt
python app.py
```
*Note: The first run might take a minute to download the Transformer model (approx. 80MB).*

### 3. Frontend Setup (React + Vite)
Open another terminal in the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

## 🛠️ Tech Stack
- **Frontend:** React, Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend:** Python Flask, Flask-CORS.
- **AI Engine:** Sentence-Transformers (HuggingFace), PyTorch.

## 🧠 How it Works
1. **Tokenization:** Your query is broken down into sub-word tokens.
2. **Embedding:** The query is converted into a 384-dimensional vector.
3. **Semantic Search:** We calculate the Cosine Similarity between your query vector and our meme dataset.
4. **Retrieval:** The top 5 memes with the highest semantic score are returned.

## 📁 Project Structure
- `/backend`: Flask server and AI logic.
- `/frontend`: React application and UI components.
- `/dataset.py`: The meme library used for retrieval.
