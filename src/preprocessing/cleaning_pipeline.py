import pandas as pd

def load_data(path):
    """Load the raw dataset."""
    return pd.read_csv(path)


def clean_data(df):
    """Clean and preprocess the dataframe."""

    # Handle missing values
    df['kyc_verified'].fillna("No", inplace=True)
    df.dropna(subset=["transaction_amount"], inplace=True)

    # Remove duplicates
    df.drop_duplicates(subset="transaction_id", inplace=True)

    # Convert timestamp to datetime
    df['timestamp'] = pd.to_datetime(df['timestamp'], errors='coerce')

    # Standardize text columns
    df['channel'] = df['channel'].str.title()

    # Convert numeric columns
    df['transaction_amount'] = pd.to_numeric(df['transaction_amount'], errors='coerce')

    return df


def feature_engineering(df):
    """Add new useful features."""

    df['hour'] = df['timestamp'].dt.hour
    df['weekday'] = df['timestamp'].dt.weekday
    df['is_high_value'] = (df['transaction_amount'] > 50000).astype(int)

    return df


def save_processed(df, output_path):
    """Save processed dataframe."""
    df.to_csv(output_path, index=False)


def run_pipeline(input_path, output_path):
    """Execute the entire pipeline."""
    
    print("📥 Loading data...")
    df = load_data(input_path)

    print("🧹 Cleaning data...")
    df = clean_data(df)

    print("🛠 Feature engineering...")
    df = feature_engineering(df)

    print("💾 Saving processed data...")
    save_processed(df, output_path)

    print("✅ Pipeline completed successfully!")



if __name__ == "__main__":
    # Example usage
    run_pipeline(
        input_path="../../data/raw/transactions.csv",
        output_path="../../data/processed/transactions_processed.csv"
    )
