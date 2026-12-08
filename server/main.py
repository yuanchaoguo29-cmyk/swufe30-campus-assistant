"""Student public endpoints and counselor-only uploads."""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from . import config, library
from .seed import run as seed
from .routes import ask, auth, content, documents, tasks

@asynccontextmanager
async def lifespan(app):
    seed()
    library.import_reference()
    yield

app = FastAPI(title="SWUFE30", version="2.0.0", lifespan=lifespan)
@app.get("/health")
def health():
    return {"status": "ok", "version": "2.0.0"}
for module in (auth, tasks, content, ask, documents):
    app.include_router(module.router)
app.mount("/", StaticFiles(directory=str(config.BASE_DIR / "web"), html=True), name="web")

