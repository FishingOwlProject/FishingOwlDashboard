from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent

class WheaterApiSettings(BaseSettings):
    WEATHER_API_KEY: str
    WEATHER_API_URL: str

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


wheater_api_settings = WheaterApiSettings()
