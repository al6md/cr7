from sentence_transformers import SentenceTransformer, InputExample, losses, SentenceTransformerTrainer, SentenceTransformerTrainingArguments
from datasets import Dataset
import os

# Define output path
OUTPUT_PATH = "ai/models/fine_tuned_bert"

def train_model():
    print("Loading base model...")
    # Use a small model for demonstration
    model = SentenceTransformer('all-MiniLM-L6-v2')

    # Define synthetic training data
    # In a real scenario, this would come from user interaction logs (Query, Document, Label)
    train_data = [
        {"text_1": "Python programming", "text_2": "Deep Learning with Python", "label": 0.9},
        {"text_1": "AI concepts", "text_2": "Artificial Intelligence: A Modern Approach", "label": 0.95},
        {"text_1": "Cooking", "text_2": "Introduction to Algorithms", "label": 0.1},
        {"text_1": "Software Design", "text_2": "Clean Code", "label": 0.85},
    ] * 20

    train_dataset = Dataset.from_list(train_data)

    # Define loss function
    train_loss = losses.CosineSimilarityLoss(model)

    print("Starting training (Fine-tuning)...")

    # Define arguments
    args = SentenceTransformerTrainingArguments(
        output_dir=OUTPUT_PATH,
        num_train_epochs=1,
        per_device_train_batch_size=4,
        learning_rate=2e-5,
        warmup_ratio=0.1,
        save_strategy="no", # Save manually at the end
    )

    trainer = SentenceTransformerTrainer(
        model=model,
        args=args,
        train_dataset=train_dataset,
        loss=train_loss,
    )

    trainer.train()

    print(f"Saving model to {OUTPUT_PATH}...")
    os.makedirs(OUTPUT_PATH, exist_ok=True)
    model.save(OUTPUT_PATH)
    print("Training complete.")

if __name__ == "__main__":
    train_model()
