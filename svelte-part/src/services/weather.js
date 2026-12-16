// Aktuelles Wetter ueber Open-Meteo (kostenlos, kein API-Key noetig).
// https://open-meteo.com/en/docs

const WMO_CODES = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Fog",
    51: "Drizzle",
    53: "Drizzle",
    55: "Drizzle",
    56: "Freezing drizzle",
    57: "Freezing drizzle",
    61: "Rain",
    63: "Rain",
    65: "Heavy rain",
    66: "Freezing rain",
    67: "Freezing rain",
    71: "Snow",
    73: "Snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Rain showers",
    81: "Rain showers",
    82: "Heavy rain showers",
    85: "Snow showers",
    86: "Snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Thunderstorm with hail",
};

export function describeWeatherCode(code) {
    return WMO_CODES[code] ?? "Unknown";
}

/**
 * Liefert { description, temperature } fuer eine Position oder null,
 * wenn die Abfrage fehlschlaegt.
 */
export async function getCurrentWeather(lat, lng) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code`;
    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        if (!data.current) return null;
        return {
            description: describeWeatherCode(data.current.weather_code),
            temperature: data.current.temperature_2m,
        };
    } catch (e) {
        console.log(`Weather request failed: ${e}`);
        return null;
    }
}
