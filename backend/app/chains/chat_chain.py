"""
LangChain chains for chat functionality
Simple, beginner-friendly implementation
"""

from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from app.config import load_google_llm


def create_chat_chain(language: str = "en"):

    llm = load_google_llm()

    # ✅ Updated system message (GENERAL, no Cameroon)
    system_message = """You are a helpful AI assistant.

Your responsibilities:
- Provide clear and simple answers
- Do not assume any specific country or region
- If the user asks medical questions, respond with general medical knowledge
- Always suggest consulting a professional for serious concerns

IMPORTANT: You are NOT a doctor. Do not give definitive diagnoses.
"""

    prompt = ChatPromptTemplate.from_messages([
        ("system", system_message),
        ("user", "{user_question}")
    ])

    parser = StrOutputParser()

    chain = prompt | llm | parser

    return chain


def get_chat_response(message: str, language: str = "en"):

    chain = create_chat_chain(language)

    response = chain.invoke({
        "user_question": message
    })

    return response