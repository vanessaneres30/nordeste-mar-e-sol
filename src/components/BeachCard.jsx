import { getWeatherDescription, getSeaCondition } from '../utils/weatherCodes';

export function BeachCard({ beach, isFavorite, onToggleFavorite, onSelect }) {
  const weatherInfo = getWeatherDescription(beach.weather?.weather_code);
  const seaInfo = getSeaCondition(beach.marine?.wave_height);

  const temp = beach.weather?.temperature_2m;
  const wind = beach.weather?.wind_speed_10m;
  const wave = beach.marine?.wave_height;
  const waterTemp = beach.marine?.sea_surface_temperature;

  return (
    <article className="beach-card" onClick={() => onSelect(beach)}>
      <div className="card-top">
        <div>
          <span className="uf-badge">{beach.state}</span>
          <h2>{beach.name}</h2>
          <p className="city-name">{beach.city}</p>
        </div>

        <button
          type="button"
          className={`btn-favorite ${isFavorite ? 'favorited' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(beach.id);
          }}
          aria-label={isFavorite ? `Remover ${beach.name} dos favoritos` : `Favoritar ${beach.name}`}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <div className="weather-highlight">
        <span className="weather-icon" aria-hidden="true">{weatherInfo.icon}</span>
        <div>
          <strong className="temp-value">
            {temp != null ? `${Math.round(temp)}°C` : '--'}
          </strong>
          <span className="weather-label">{weatherInfo.label}</span>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-item">
          <small>Ondas</small>
          <strong>{wave != null ? `${wave.toFixed(1)} m` : 'Sem leitura'}</strong>
        </div>
        <div className="metric-item">
          <small>Água do mar</small>
          <strong>{waterTemp != null ? `${Math.round(waterTemp)}°C` : 'Sem leitura'}</strong>
        </div>
        <div className="metric-item">
          <small>Vento</small>
          <strong>{wind != null ? `${Math.round(wind)} km/h` : '--'}</strong>
        </div>
      </div>

      <div className="card-footer">
        <span className={`sea-badge ${seaInfo.className}`}>{seaInfo.label}</span>
        <span className="details-hint">Ver 5 dias →</span>
      </div>
    </article>
  );
}

