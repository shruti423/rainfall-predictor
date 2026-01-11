# 🌧️ Rainfall Prediction Web App (AI-Powered)

A full-stack machine learning web application that predicts whether it will rain tomorrow based on atmospheric conditions.  
The model is trained on the **Australian Weather Dataset** and deployed using a Flask backend with an interactive frontend.

---

## Application Screenshots

<p align="center">
  <img src="screenshots/ui-dark.png" width="300" />
  <img src="screenshots/ui-light.png" width="300" />
</p>

<p align="center">
  <img src="screenshots/prediction.png" width="400" />
</p>

---

## 🚀 Features

- 🌦️ Predicts **Rain Tomorrow (Yes / No)**
- 📊 Displays **rain probability** with confidence level (Low / Medium / High)
- 🎨 Modern, responsive UI with **dark/light theme toggle**
- 🔌 REST API built with **Flask**
- 🤖 ML model trained using **scikit-learn**
- 🌐 Frontend communicates with backend via JSON API

---

## 🧠 Machine Learning Model

- **Algorithm:** Logistic Regression  
- **Dataset:** Australian Weather Dataset  
- **Target Variable:** `RainTomorrow`  

### Preprocessing Pipeline
- Missing value imputation
- One-Hot Encoding for categorical features
- Feature scaling

### Model Output
- Binary prediction (`Yes` / `No`)
- Probability of rain using `predict_proba`

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Python
- Flask
- Flask-CORS

### Machine Learning
- pandas
- numpy
- scikit-learn
- joblib

---

## 📂 Project Structure

```
rainfall-predictor/
│
├── backend/
│   ├── app.py
│   ├── aussie_rain.joblib
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── screenshots/
│   ├── ui-dark.png
│   ├── ui-light.png
│   └── prediction.png
│
└── README.md

```

---

## ⚙️ How It Works

1. User enters weather conditions in the UI  
2. Frontend sends input data to the Flask API  
3. Backend:
   - Builds the full feature vector
   - Applies preprocessing
   - Runs the ML model
4. Backend returns:
   ```json
   {
     "prediction": "Yes",
     "probability": 0.82,
     "confidence": "High"
   }
   ```
5. Frontend displays a clear and consistent result

## ▶️ Running the Project Locally

Follow these steps to run the project on your local machine.

---

### Clone the Repository

```
git clone https://github.com/shruti423/rainfall-predictor.git
cd rainfall-predictor

```
### Set Up and Run the Backend (Flask API)

Navigate to the backend folder:
```
cd backend
```

Install required dependencies:
```
pip install -r requirements.txt
```

Start the Flask server:
```
python app.py
```

If everything is correct, you should see:
```
Running on http://127.0.0.1:5000
```

### Run the Frontend

Open the frontend folder and launch:
```
frontend/index.html
```

You can:
- Double-click the file, or
- Use Live Server extension in VS Code (recommended)

Make sure the Flask backend is running before submitting the form from the frontend.

## Notes

- This project is built for learning and demonstration purposes
- Predictions depend on historical patterns and may not reflect real-world weather
- The ML model and preprocessing pipeline are fully reproducible

## Acknowledgements

- Australian Bureau of Meteorology dataset
- scikit-learn documentation


## Author

**Shruti**  
B.Tech CSE | Web Development & Machine Learning Enthusiast