import os
from pathlib import Path

import joblib
import pandas as pd
from dotenv import load_dotenv
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

load_dotenv()

MODEL_PATH = Path(os.getenv("MODEL_PATH", "models/phishing_detector.joblib"))
DATASET_PATH = Path(os.getenv("DATASET_PATH", "data/email_dataset.csv"))
MODEL_BUNDLE = None


def load_dataset():
    dataset = pd.read_csv(DATASET_PATH)
    dataset["text"] = dataset["text"].fillna("")
    dataset["label"] = dataset["label"].fillna("")
    return dataset


def build_pipeline():
    return Pipeline(
        steps=[
            (
                "vectorizer",
                TfidfVectorizer(
                    lowercase=True,
                    stop_words="english",
                    ngram_range=(1, 2),
                    min_df=1,
                ),
            ),
            ("classifier", LogisticRegression(max_iter=1000, class_weight="balanced")),
        ]
    )


def train_and_save_model():
    dataset = load_dataset()
    x_train, x_test, y_train, y_test = train_test_split(
        dataset["text"], dataset["label"], test_size=0.2, random_state=42, stratify=dataset["label"]
    )

    pipeline = build_pipeline()
    pipeline.fit(x_train, y_train)
    score = pipeline.score(x_test, y_test)

    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump({"pipeline": pipeline, "accuracy": score}, MODEL_PATH)
    return {"accuracy": score, "model_path": str(MODEL_PATH)}


def ensure_model():
    if not MODEL_PATH.exists():
        train_and_save_model()


def load_model_bundle():
    global MODEL_BUNDLE
    ensure_model()
    if MODEL_BUNDLE is None:
        MODEL_BUNDLE = joblib.load(MODEL_PATH)
    return MODEL_BUNDLE


def predict_email(subject: str, sender: str, text: str):
    bundle = load_model_bundle()
    pipeline = bundle["pipeline"]
    combined_text = " ".join([subject.strip(), sender.strip(), text.strip()]).strip()
    probabilities = pipeline.predict_proba([combined_text])[0]
    classes = list(pipeline.classes_)
    phishing_index = classes.index("phishing")
    probability = float(probabilities[phishing_index])
    prediction = "Phishing" if probability >= 0.5 else "Legitimate"

    vectorizer = pipeline.named_steps["vectorizer"]
    classifier = pipeline.named_steps["classifier"]
    feature_names = vectorizer.get_feature_names_out()
    transformed = vectorizer.transform([combined_text])
    feature_indices = transformed.nonzero()[1]
    weights = classifier.coef_[0]

    ranked_terms = sorted(
        (
            (feature_names[index], float(transformed[0, index] * weights[index]))
            for index in feature_indices
            if weights[index] > 0
        ),
        key=lambda item: item[1],
        reverse=True,
    )

    top_terms = [term for term, _ in ranked_terms[:5]]
    highlight_phrases = [term for term in top_terms if " " not in term][:5]

    return {
        "prediction": prediction,
        "probability": round(probability, 4),
        "top_terms": top_terms,
        "highlight_phrases": highlight_phrases,
    }
