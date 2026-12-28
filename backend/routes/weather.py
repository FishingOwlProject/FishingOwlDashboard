
from fastapi import APIRouter, Query

from enums.WheaterLanguage import WheaterLanguage
from services.WeatherService import (
    get_current_weather,
    get_two_day_forecast,
)

from schemas.WeatherSchemas import (
    CurrentWeatherResponse,
    WeatherForecastResponse,
)

router = APIRouter(
    prefix="/api/v1/weather",
    tags=["Weather"],
)


@router.get(
    "",
    response_model=CurrentWeatherResponse,
)
async def get_weather(
    language: WheaterLanguage | None = Query(default=None),
    latitude: float = Query(),
    longitude: float = Query(),
):
    return await get_current_weather(
        language=language,
        latitude=latitude,
        longitude=longitude,
    )


@router.get(
    "/forecast",
    response_model=WeatherForecastResponse,
)
async def get_weather_forecast_for_three_days(
    language: WheaterLanguage | None = Query(default=None),
    latitude: float = Query(),
    longitude: float = Query(),
):
    return await get_two_day_forecast(
        language=language,
        latitude=latitude,
        longitude=longitude,
    )
