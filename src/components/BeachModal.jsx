import { useEffect } from 'react';
import { formatShortDate, getSeaCondition, getWeatherDescription } from '../utils/weatherCodes';

export function BeachModal({ beach, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!beach) return null;

  const weatherInfo = getWeatherDescription(beach.weather?.weather_code);
  const seaInfo = getSeaCondition(beach.marine?.wave_height);
  const daily = beach.daily;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar detalhes">
          ✕
        </button>

        <div className="modal-header">
          <span className="uf-badge">{beach.state}</span>
          <h2>{beach.name} — {beach.city}</h2>
          <p className="modal-highlight">{beach.highlight}</p>
        </div>

        <div className="modal-summary">
          <div>
            <strong>Clima agora:</strong> {weatherInfo.icon} {weatherInfo.label} (
            {beach.weather?.temperature_2m != null ? `${Math.round(beach.weather.temperature_2m)}°C` : '--'})
          </div>
          <div>
            <strong>Sensação térmica:</strong>{' '}
            {beach.weather?.apparent_temperature != null
              ? `${Math.round(beach.weather.apparent_temperature)}°C`
              : '--'}
          </div>
          <div>
            <strong>Umidade:</strong>{' '}
            {beach.weather?.relative_humidity_2m != null
              ? `${beach.weather.relative_humidity_2m}%`
              : '--'}
          </div>
          <div>
            <strong>Condição do mar:</strong> {seaInfo.label} (período:{' '}
            {beach.marine?.wave_period != null ? `${beach.marine.wave_period.toFixed(1)}s` : 'N/A'})
          </div>
        </div>

        {daily?.time && (
          <div className="forecast-section">
            <h3>Previsão para os próximos 5 dias</h3>
            <div className="forecast-list">
              {daily.time.map((date, idx) => (
                <div key={date} className="forecast-row">
                  <span>{formatShortDate(date)}</span>
                  <span>
                    Máx {Math.round(daily.temperature_2m_max[idx])}° / Mín{' '}
                    {Math.round(daily.temperature_2m_min[idx])}°
                  </span>
                  <span>UV {daily.uv_index_max[idx]?.toFixed(1)}</span>
                  <span>Chuva {daily.precipitation_probability_max[idx]}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

