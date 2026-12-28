
from schemas.CamelIgnoreExtra import CamelIgnoreExtra


class WeatherCondition(CamelIgnoreExtra):
    text: str | None = None
    icon: str | None = None
    code: int | None = None


class CurrentWeatherResponse(CamelIgnoreExtra):
    last_updated: str | None = None
    last_updated_epoch: int | None = None

    temp_c: float | None = None
    temp_f: float | None = None

    feelslike_c: float | None = None
    feelslike_f: float | None = None

    windchill_c: float | None = None
    windchill_f: float | None = None

    heatindex_c: float | None = None
    heatindex_f: float | None = None

    dewpoint_c: float | None = None
    dewpoint_f: float | None = None

    condition: WeatherCondition | None = None

    wind_mph: float | None = None
    wind_kph: float | None = None
    wind_degree: int | None = None
    wind_dir: str | None = None

    pressure_mb: float | None = None
    pressure_in: float | None = None

    precip_mm: float | None = None
    precip_in: float | None = None

    humidity: int | None = None
    cloud: int | None = None
    is_day: int | None = None

    uv: float | None = None

    gust_mph: float | None = None
    gust_kph: float | None = None


class HourlyForecastResponse(CamelIgnoreExtra):
    time_epoch: int | None = None
    time: str | None = None

    temp_c: float | None = None
    temp_f: float | None = None

    condition: WeatherCondition | None = None

    wind_mph: float | None = None
    wind_kph: float | None = None
    wind_degree: int | None = None
    wind_dir: str | None = None

    pressure_mb: float | None = None
    pressure_in: float | None = None

    precip_mm: float | None = None
    precip_in: float | None = None
    snow_cm: float | None = None

    humidity: int | None = None
    cloud: int | None = None

    feelslike_c: float | None = None
    feelslike_f: float | None = None

    windchill_c: float | None = None
    windchill_f: float | None = None

    heatindex_c: float | None = None
    heatindex_f: float | None = None

    dewpoint_c: float | None = None
    dewpoint_f: float | None = None

    will_it_rain: int | None = None
    will_it_snow: int | None = None

    is_day: int | None = None

    vis_km: float | None = None
    vis_miles: float | None = None

    chance_of_rain: int | None = None
    chance_of_snow: int | None = None

    gust_mph: float | None = None
    gust_kph: float | None = None

    uv: float | None = None


class ForecastDayResponse(CamelIgnoreExtra):
    date: str
    date_epoch: int | None = None
    hour: list[HourlyForecastResponse]


class WeatherForecastResponse(CamelIgnoreExtra):
    forecastday: list[ForecastDayResponse]
