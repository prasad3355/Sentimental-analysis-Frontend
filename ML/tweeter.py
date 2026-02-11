import re
import pickle
import numpy as np
import pandas as pd
from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
import nltk
nltk.download('stopwords')


print(stopwords.words('english'))
column_names = ['target' , 'id', 'date' , 'flag' , 'user' , 'text']
df = pd.read_csv("data.csv",encoding='ISO-8859-1',names=column_names)
print(df.head())
print(df.isnull().sum())
df.replace({'target':{4:1}},inplace=True)
print(df['target'].value_counts())

#steamming(process of reducing word into its key word) || 1st step

port_steam = PorterStemmer()
def steaming(content):

 stemed_content = re.sub('[^a-zA-Z]','',content)
 stemed_content = stemed_content.lower()
 stemed_content = stemed_content.split()
 stemed_content = [port_steam.stem(word) for word in stemed_content if not word in stopwords.words('english')]
 stemed_content = ' '.join(stemed_content)
 return stemed_content

df['stemed_content'] = df['text'].apply(steaming)
print(df['stemed_content'])
print(df.head())
print(df['target'])

#fitting stemming data into another object || 2nd step

x = df['stemed_content'].values
y = df['target'].values

print(x)

print(y)

#split data into training and test data || 3rd step

x_train,x_test,y_train,y_test = train_test_split(x,y, test_size=0.2, stratify=y,random_state=2)
print(x.shape)
print(x_train.shape)
print(x_test.shape)

#feature extraction (converting text to numerical data using Tfidfvectorizer) || 4th step

vectorizer = TfidfVectorizer()

x_train = vectorizer.fit_transform(x_train)
x_test = vectorizer.transform(x_test)

print(x_train)
print(x_test)

#training the ml model using logistic regression || 5th step

model = LogisticRegression(max_iter=1000)
model.fit(x_train,y_train)

#model evaluation using accuracy score || 6th step

x_prediction = model.predict(x_train)
train_data_accuracy = accuracy_score(y_train,x_prediction)
print("accuracy score:",train_data_accuracy)
#model accuracy is 99% (0.99812265625)

#saving the modelfile and vectorizer file || 7th step

filename = 'Twitter_trained_model.sav'
pickle.dump(model,open(filename,'wb'))
pickle.dump(vectorizer,open("vectorizer.sav",'wb'))



#using the saved model for future prediction || 8th step

loaded_model = pickle.load(open(r'C:\Users\babul\ml_project\Twitter_trained_model.sav','rb'))
loaded_vectorizer = pickle.load(open(r'C:\Users\babul\ml_project\vectorizer.sav', 'rb'))
print("everything ok")
x_new = x_test[3]
print(y_test[3])

prediction = loaded_model.predict(x_new.reshape(1,-1))
print(prediction)

if(prediction[0] == 0):
 print("negative twite")
else:
 print("positive twite")