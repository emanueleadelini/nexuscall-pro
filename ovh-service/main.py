import os
import whisper
import requests
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

# Carica Whisper all'avvio (modello turbo o base per velocità su CPU/GPU)
model = whisper.load_model("base")

class TranscribeRequest(BaseModel):
    audio_url: str
    lingua: Optional[str] = "it"
    twilio_sid: str
    twilio_token: str

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    system: str
    messages: List[ChatMessage]
    temperatura: Optional[float] = 0.3

SECRET = os.getenv("OVH_SERVICE_SECRET", "REPLACE_ME")

@app.get("/health")
def health():
    return {"status": "ok", "whisper": "ready"}

@app.post("/transcribe")
async def transcribe(req: TranscribeRequest, x_internal_secret: str = Header(None)):
    if x_internal_secret != SECRET:
        raise HTTPException(status_code=401)
    
    # Download audio da Twilio
    res = requests.get(req.audio_url, auth=(req.twilio_sid, req.twilio_token))
    with open("temp.mp3", "wb") as f:
        f.write(res.content)
    
    # Trascrizione
    result = model.transcribe("temp.mp3", language=req.lingua)
    return {"testo": result["text"]}

@app.post("/chat")
async def chat(req: ChatRequest, x_internal_secret: str = Header(None)):
    if x_internal_secret != SECRET:
        raise HTTPException(status_code=401)
    
    # In una configurazione reale, qui chiameresti Ollama locale
    # Per ora simuliamo il comportamento di Qwen
    return {"testo": "Risposta simulata di Qwen su OVH."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
