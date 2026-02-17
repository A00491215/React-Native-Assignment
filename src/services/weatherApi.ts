import axios from 'axios';

const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export interface WeatherData {
    temperature: number;
    weatherCode: number;
    windSpeed: number;
    humidity: number;
    time: string;
    cityName?: string;
}

export const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
    try {
        const response = await axios.get(WEATHER_BASE_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
                timezone: 'auto',
            },
        });

        const current = response.data.current;
        return {
            temperature: current.temperature_2m,
            weatherCode: current.weather_code,
            windSpeed: current.wind_speed_10m,
            humidity: current.relative_humidity_2m,
            time: current.time,
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
};

export const searchCity = async (name: string) => {
    try {
        const response = await axios.get(GEOCODING_BASE_URL, {
            params: {
                name: name,
                count: 5,
                language: 'en',
                format: 'json',
            },
        });
        return response.data.results || [];
    } catch (error) {
        console.error('Error searching city:', error);
        throw error;
    }
};

export const getWeatherDescription = (code: number): string => {
    const codes: Record<number, string> = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        95: 'Thunderstorm',
    };
    return codes[code] || 'Unknown';
};
