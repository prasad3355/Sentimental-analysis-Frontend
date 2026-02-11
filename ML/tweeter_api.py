from fastapi import FastAPI
from pydantic import BaseModel
import pickle
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer

nltk.download("stopwords")
  
app = FastAPI()

# load saved model and vectorizer
model = pickle.load(open("Twitter_trained_model.sav", "rb"))
vectorizer = pickle.load(open("vectorizer.sav", "rb"))

stemmer = PorterStemmer()

class Tweet(BaseModel):
    text: str

def preprocess(text):
    text = re.sub('[^a-zA-Z]', ' ', text)
    text = text.lower().split()
    text = [stemmer.stem(w) for w in text if w not in stopwords.words('english')]
    return " ".join(text)

@app.post("/predict")
def predict_sentiment(tweet: Tweet):
    processed_text = preprocess(tweet.text)
    vector = vectorizer.transform([processed_text])
    prediction = model.predict(vector)[0]

    return {
        "sentiment": "Positive Tweet" if prediction == 1 else "Negative Tweet"
    }