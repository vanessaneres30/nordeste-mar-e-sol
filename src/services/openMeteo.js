const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const MARINE_URL = 'https://marine-api.open-meteo.com/v1/marine';

export async function fetchBeachesConditions(beaches, signal) {
  const latitudes = beaches.map((b) => b.lat).join(',');
  const longitudes = beaches.map((b) => b.lon).join(',');

  const forecastParams = new URLSearchParams({
    latitude: latitudes,
    longitude: longitudes,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max',
    timezone: 'America/Sao_Paulo',
    forecast_days: '5',
  });

  const marineParams = new URLSearchParams({
    latitude: latitudes,
    longitude: longitudes,
    current: 'wave_height,wave_period,sea_surface_temperature',
    timezone: 'America/Sao_Paulo',
  });

  const [forecastRes, marineRes] = await Promise.all([
    fetch(`${FORECAST_URL}?${forecastParams.toString()}`, { signal }),
    fetch(`${MARINE_URL}?${marineParams.toString()}`, { signal }),
  ]);

  if (!forecastRes.ok || !marineRes.ok) {
    throw new Error('Falha ao consultar os dados meteorológicos na Open-Meteo.');
  }

  const forecastRaw = await forecastRes.json();
  const marineRaw = await marineRes.json();

  // Open-Meteo retorna objeto único se houver 1 coordenada, ou array se houver várias
  const forecastList = Array.isArray(forecastRaw) ? forecastRaw : [forecastRaw];
  const marineList = Array.isArray(marineRaw) ? marineRaw : [marineRaw];

  return beaches.map((beach, index) => ({
    ...beach,
    weather: forecastList[index]?.current || null,
    daily: forecastList[index]?.daily || null,
    marine: marineList[index]?.current || null,
  }));
}

