# AI Book Recommender Platform

A smart book recommendation platform powered by Deep Learning (Transformer Models) and Google Gemini AI.

## Features
- **Smart Recommendations:** Uses fine-tuned BERT embeddings and Cosine Similarity.
- **AI Explanations:** Google Gemini explains *why* a book was recommended.
- **Hybrid System:** Combines content-based filtering with collaborative filtering signals.
- **Modern UI:** Responsive, RTL-supported interface with Dark Mode ready structure.
- **Authentication:** Secure JWT-based login and registration.

## Project Structure
```
/app
  /api          # API Endpoints (Auth, Books, Recommend)
  /core         # Config, Database, Security
  /models       # Database Models
  /schemas      # Pydantic Schemas
  /services     # Business Logic (Recommendation Engine)
/ai
  /transformer  # Embedding Generation & Inference
  /models       # Saved Fine-tuned Models
/frontend
  /templates    # Jinja2 HTML Templates
  /static       # CSS/JS Assets
/scripts        # Data Seeding & Maintenance
```

## Setup & Running

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` (already done) and set your MongoDB URL and Google Gemini API Key.
   ```bash
   GEMINI_API_KEY=your_key_here
   ```

3. **Seed Data**
   Populate the database with sample books and users.
   ```bash
   python scripts/seed_data.py
   ```

4. **Generate Embeddings**
   Compute vector embeddings for all books.
   ```bash
   python scripts/generate_embeddings.py
   ```

5. **Run the Server**
   ```bash
   uvicorn main:app --reload
   ```
   Visit `http://localhost:8000` in your browser.

## AI Model
The system uses `sentence-transformers/all-MiniLM-L6-v2` for generating dense vector representations of book descriptions and user preferences. The model can be fine-tuned using `ai/transformer/training.py`.

## API Documentation
Once running, visit `http://localhost:8000/docs` for the interactive Swagger UI.
