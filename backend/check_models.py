from google import genai

client = genai.Client(api_key="AIzaSyAy14DzCw6LOctJExb-7mB3ZUtbJsjDOu0")

models = client.models.list()

for m in models:
    print(m.name)