# CreditGuard AI – Intelligent Credit Risk & Loan Default Prediction

An end-to-end machine learning project that estimates the likelihood of loan default from an applicant's financial profile, loan details, and credit history. The project combines a supervised learning workflow with a FastAPI backend and a web interface.

> **Purpose:** This project is an educational and portfolio demonstration of machine learning for credit-risk assessment. Its predictions should not be used as the sole basis for real lending decisions.

## Overview

CreditGuard AI predicts the target variable `loan_status`:

- `0` – the loan was not recorded as a default in the dataset.
- `1` – the loan was recorded as a default in the dataset.

The trained model produces a probability for the positive class. A separately saved classification threshold is then used to convert that probability into a risk classification. The threshold is stored in `best_threshold.pkl`.

## Key Features

- Data cleaning and exploratory data analysis (EDA).
- Preprocessing of numerical and categorical applicant attributes.
- Supervised learning for loan-default prediction.
- Model evaluation and hyperparameter tuning.
- Classification-threshold optimization using predicted probabilities.
- Saved model pipeline and threshold loaded with Joblib.
- FastAPI backend for serving predictions.
- Web frontend for entering loan-application information and viewing results.

## Dataset

The project uses the [Credit Risk Dataset on Kaggle](https://www.kaggle.com/datasets/laotse/credit-risk-dataset).

The dataset includes applicant, loan, and credit-history attributes, including:

| Feature | Description |
|---|---|
| `person_age` | Applicant age |
| `person_income` | Applicant income |
| `person_home_ownership` | Home-ownership status |
| `person_emp_length` | Employment length |
| `loan_intent` | Purpose of the loan |
| `loan_grade` | Loan grade |
| `loan_amnt` | Loan amount |
| `loan_int_rate` | Loan interest rate |
| `loan_percent_income` | Loan amount as a proportion of income |
| `cb_person_default_on_file` | Historical default indicator in credit bureau data |
| `cb_person_cred_hist_length` | Length of credit history |
| `loan_status` | Target variable indicating recorded loan default status |

The notebook contains the project's data preparation and analysis workflow. Refer to it for the exact cleaning, preprocessing, training, and evaluation steps.

## Technology Stack

- **Language:** Python
- **Data processing:** Pandas, NumPy
- **Machine learning:** Scikit-learn, XGBoost (and LightGBM where used in the notebook)
- **API:** FastAPI
- **Model persistence:** Joblib
- **Frontend:** HTML, CSS, JavaScript / static web assets
- **Development:** Jupyter Notebook, Git, GitHub

## Repository Structure

```text
Credit_risk/
│
├── Data/                       # Dataset and related data files
├── Tainingpurpose/             # Training-related resources
├── static/                     # Frontend static assets
├── main.ipynb                  # Data analysis, model development and evaluation
├── fast.py                     # FastAPI application
├── credit_risk_model.pkl       # Serialized trained ML pipeline
├── best_threshold.pkl          # Optimized classification threshold
├── requirement.txt             # Python dependencies
└── README.md
```

*If your local folder or dependency filename differs, adjust the commands below to match the actual repository files.*

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Aryan-Ghasoliya/Credit_risk.git
cd Credit_risk
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirement.txt
```

Use the dependency file committed in the repository. For reliable model loading, keep the Scikit-learn, NumPy, XGBoost, and other model-related package versions compatible with the environment in which the `.pkl` artifacts were created.

### 4. Run the Jupyter Notebook

```bash
jupyter notebook main.ipynb
```

Run the notebook cells in order to explore the dataset and review the model-development workflow.

### 5. Start the FastAPI application

From the repository root, run:

```bash
uvicorn fast:app --reload
```

Then open the interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

The API requires the saved model and threshold artifacts to be available at the paths expected by `fast.py`.

## Prediction Workflow

```text
Applicant information
        |
        v
Input validation (FastAPI / Pydantic)
        |
        v
Trained preprocessing + ML pipeline
        |
        v
Default probability
        |
        v
Optimized classification threshold
        |
        v
Risk classification / prediction response
```

## Model Artifacts

| File | Purpose |
|---|---|
| `credit_risk_model.pkl` | Saved machine learning pipeline used for inference |
| `best_threshold.pkl` | Saved decision threshold used to classify predicted probabilities |

**Important:** Pickle/joblib model files should only be loaded from trusted sources. Model artifacts created with one library version may not load correctly with incompatible versions.

## Future Improvements

- Add automated unit and API tests.
- Add structured logging and clearer API error responses.
- Add model monitoring and data-drift checks.
- Add explainability views for individual predictions.
- Add a reproducible training pipeline and experiment tracking.
- Deploy the API and frontend with documented environment configuration.

## Author

**Aryan Ghasoliya**

- GitHub: [Aryan-Ghasoliya](https://github.com/Aryan-Ghasoliya)
- Project repository: [Credit_risk](https://github.com/Aryan-Ghasoliya/Credit_risk)

---

If you find this project useful, feel free to explore the repository and share feedback.
