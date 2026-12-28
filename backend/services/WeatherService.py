
import httpx

from enums.WheaterLanguage import WheaterLanguage
from configs.WheatherApiSettings import wheater_api_settings

from schemas.WeatherSchemas import (
    CurrentWeatherResponse,
    WeatherForecastResponse,
)


async def get_current_weather(
    latitude: float,
    longitude: float,
    language: WheaterLanguage | None,
) -> CurrentWeatherResponse:

    url = f"{wheater_api_settings.WEATHER_API_URL}/current.json"

    params = {
        "key": wheater_api_settings.WEATHER_API_KEY,
        "q": f"{latitude},{longitude}",
    }

    if language is not None:
        params["lang"] = language.value

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url, params=params)
        response.raise_for_status()

        data = response.json()

        return CurrentWeatherResponse.model_validate(data["current"])


async def get_two_day_forecast(
    latitude: float,
    longitude: float,
    language: WheaterLanguage | None,
) -> WeatherForecastResponse:

    url = f"{wheater_api_settings.WEATHER_API_URL}/forecast.json"

    params = {
        "key": wheater_api_settings.WEATHER_API_KEY,
        "q": f"{latitude},{longitude}",
        "days": 3,
    }

    if language is not None:
        params["lang"] = language.value

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url, params=params)
        response.raise_for_status()

        data = response.json()

        return WeatherForecastResponse.model_validate(
            {
                "forecastday": data["forecast"]["forecastday"][:3]
            }
        )
