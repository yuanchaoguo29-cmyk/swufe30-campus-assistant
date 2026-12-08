"""Runtime paths and counselor authentication configuration."""
import os
from pathlib import Path
try:
    from dotenv import load_dotenv
    load_dotenv(Path(__file__).resolve().parent.parent / ".env", override=False)
except ImportError:
    pass
BASE_DIR = Path(__file__).resolve().parent.parent
SERVER_DIR = BASE_DIR / "server"
DATA_DIR = Path(os.environ.get("SWUFE_DATA_DIR", SERVER_DIR / "data"))
UPLOAD_DIR = DATA_DIR / "uploads"
DB_PATH = DATA_DIR / "swufe30.db"
JWT_SECRET = os.environ.get("JWT_SECRET", "dev-only-secret-change-me-0123456789abcdef")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = 60 * 12
COOKIE_SECURE = os.environ.get("COOKIE_SECURE", "false").lower() == "true"
def ensure_dirs():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

