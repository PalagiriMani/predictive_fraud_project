import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from joblib import dump

# 1. Load processed dataset
df = pd.read_csv("../data/transactions_processed.csv")

# 2. Select features for model
FEATURES = ["account_age_days", "transaction_amount", "hour", "weekday", "is_high_value"]

X = df[FEATURES]
y = df["is_fraud"]

# 3. Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

# 4. Train model
model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# 5. Save model
dump(model, "fraud_model.pkl")

print("🎉 Model trained successfully and saved as fraud_model.pkl")
