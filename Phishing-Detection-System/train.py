import pandas as pd
import numpy as np
import re
import pickle
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import LinearSVC
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, f1_score

# =========================
# LOAD DATASET
# =========================

print("Loading dataset...")

df = pd.read_csv("dataset/PhiUSIIL_Phishing_URL_Dataset.csv")

print(df.head())

print("Columns:", df.columns.tolist())

print("\nLabel distribution:")

print(df["label"].value_counts())

print("\nSample phishing URLs:")

print(df[df["label"] == 0]["URL"].head(3).tolist())

print("\nSample legitimate URLs:")

print(df[df["label"] == 1]["URL"].head(3).tolist())

# =========================
# FIND URL + LABEL COLUMN
# =========================

url_column = "URL"

label_column = "label"

# =========================
# DATA CLEANING
# =========================

df.drop_duplicates(inplace=True)

df.dropna(subset=[url_column, label_column], inplace=True)

df[url_column] = df[url_column].astype(str)

# =========================
# NLP PREPROCESSING
# =========================

def clean_url(text):

    # Remove protocol
    text = re.sub(r"https?://", "", text)

    # Split URL into tokens
    tokens = re.split(r"[^a-zA-Z0-9]", text)

    # Keep useful tokens
    tokens = [
        t.lower()
        for t in tokens
        if len(t) >= 2 and re.search(r"[a-zA-Z]", t)
    ]

    return " ".join(tokens)

df["cleaned_url"] = df[url_column].apply(clean_url)

# Remove empty cleaned URLs

df = df[df["cleaned_url"].str.strip() != ""]

# =========================
# TRAIN TEST SPLIT
# =========================

X = df["cleaned_url"]

y = df[label_column]

X_train_text, X_test_text, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# =========================
# TF-IDF VECTORIZATION
# =========================

vectorizer = TfidfVectorizer(
    max_features=10000,
    ngram_range=(1, 2),
    min_df=2
)

X_train = vectorizer.fit_transform(X_train_text)

X_test = vectorizer.transform(X_test_text)

# =========================
# TRAIN & EVALUATE MODELS
# =========================

models = {

    "Logistic Regression": LogisticRegression(
        max_iter=1000
    ),

    "Naive Bayes": MultinomialNB(),

    "Random Forest": RandomForestClassifier(
        n_estimators=50,
        random_state=42
    ),

    "SVM": LinearSVC(
        max_iter=2000,
        class_weight="balanced"
    ),
}

best_model = None

best_score = 0

best_model_name = ""

# Lists for graph

model_names = []

f1_scores = []

for name, model in models.items():

    print(f"\n========================")
    print(name)
    print("========================")

    # Train model
    model.fit(X_train, y_train)

    # Predict test data
    predictions = model.predict(X_test)

    # Accuracy
    accuracy = accuracy_score(y_test, predictions)

    # F1 Score
    f1 = f1_score(
        y_test,
        predictions,
        average="weighted"
    )

    print("Accuracy:", accuracy)

    print("F1 Score:", f1)

    print("\nClassification Report:")

    print(classification_report(y_test, predictions))

    # Save for graph
    model_names.append(name)

    f1_scores.append(f1)

    # Find best model
    if f1 > best_score:

        best_score = f1

        best_model = model

        best_model_name = name

print("\n========================")
print("BEST MODEL:", best_model_name)
print("========================")

# =========================
# MODEL COMPARISON GRAPH
# =========================

plt.figure(figsize=(8, 5))

plt.bar(model_names, f1_scores)

plt.xlabel("Models")

plt.ylabel("F1 Score")

plt.title("Model Comparison Using F1 Score")

plt.savefig("model_comparison.png")

plt.show()

# =========================
# HYPERPARAMETER TUNING - SVM
# =========================

print("\n===================================")
print("Running Hyperparameter Tuning on SVM...")
print("===================================")

svm_params = {

    "C": [0.01, 0.1, 1, 10]
}

svm_grid = GridSearchCV(

    LinearSVC(
        max_iter=2000,
        class_weight="balanced"
    ),

    svm_params,

    cv=5,

    n_jobs=1
)

svm_grid.fit(X_train, y_train)

best_svm = svm_grid.best_estimator_

print("\nBest SVM Parameters:")

print(svm_grid.best_params_)

# =========================
# EVALUATE TUNED SVM
# =========================

svm_predictions = best_svm.predict(X_test)

svm_accuracy = accuracy_score(
    y_test,
    svm_predictions
)

svm_f1 = f1_score(
    y_test,
    svm_predictions,
    average="weighted"
)

print("\nTUNED SVM RESULTS")

print("Accuracy:", svm_accuracy)

print("F1 Score:", svm_f1)

# =========================
# HYPERPARAMETER TUNING - RANDOM FOREST
# =========================

print("\n===================================")
print("Running Hyperparameter Tuning on Random Forest...")
print("===================================")

rf_params = {

    "n_estimators": [50, 100],

    "max_depth": [10, 20, None]
}

rf_grid = GridSearchCV(

    RandomForestClassifier(
        random_state=42
    ),

    rf_params,

    cv=5,

    n_jobs=1
)

rf_grid.fit(X_train, y_train)

best_rf = rf_grid.best_estimator_

print("\nBest Random Forest Parameters:")

print(rf_grid.best_params_)

# =========================
# EVALUATE TUNED RANDOM FOREST
# =========================

rf_predictions = best_rf.predict(X_test)

rf_accuracy = accuracy_score(
    y_test,
    rf_predictions
)

rf_f1 = f1_score(
    y_test,
    rf_predictions,
    average="weighted"
)

print("\nTUNED RANDOM FOREST RESULTS")

print("Accuracy:", rf_accuracy)

print("F1 Score:", rf_f1)

# =========================
# FINAL BEST MODEL SELECTION
# =========================

if rf_f1 > svm_f1:

    best_model = best_rf

    final_model_name = "Tuned Random Forest"

    final_predictions = rf_predictions

    final_accuracy = rf_accuracy

    final_f1 = rf_f1

else:

    best_model = best_svm

    final_model_name = "Tuned SVM"

    final_predictions = svm_predictions

    final_accuracy = svm_accuracy

    final_f1 = svm_f1

print("\n===================================")
print("FINAL BEST MODEL:", final_model_name)
print("===================================")

# =========================
# FINAL EVALUATION
# =========================

print("\nFINAL RESULTS")

print("Accuracy:", final_accuracy)

print("F1 Score:", final_f1)

print("\nConfusion Matrix:")

cm = confusion_matrix(
    y_test,
    final_predictions
)

print(cm)

print("\nClassification Report:")

print(classification_report(
    y_test,
    final_predictions
))

# =========================
# CONFUSION MATRIX GRAPH
# =========================

plt.figure(figsize=(6, 5))

sns.heatmap(
    cm,
    annot=True,
    fmt="d",
    cmap="Blues",
    xticklabels=["Phishing", "Legitimate"],
    yticklabels=["Phishing", "Legitimate"]
)

plt.xlabel("Predicted Label")

plt.ylabel("Actual Label")

plt.title("Confusion Matrix")

plt.savefig("confusion_matrix.png")

plt.show()

# =========================
# SAVE MODEL
# =========================

import os

os.makedirs("models", exist_ok=True)

pickle.dump(
    best_model,
    open("models/model.pkl", "wb")
)

pickle.dump(
    vectorizer,
    open("models/vectorizer.pkl", "wb")
)

print("\nModel and vectorizer saved successfully!")