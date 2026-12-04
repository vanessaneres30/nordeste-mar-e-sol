const WMO_CODES = {
  0: { label: 'Céu limpo', icon: '☀️' },
  1: { label: 'Predomínio de sol', icon: '🌤️' },
  2: { label: 'Parcialmente nublado', icon: '⛅' },
  3: { label: 'Nublado', icon: '☁️' },
  45: { label: 'Neblina', icon: '🌫️' },
  48: { label: 'Neblina densa', icon: '🌫️' },
  51: { label: 'Garoa leve', icon: '🌦️' },
  53: { label: 'Garoa moderada', icon: '🌦️' },
  55: { label: 'Garoa intensa', icon: '🌧️' },
  61: { label: 'Chuva leve', icon: '🌧️' },
  63: { label: 'Chuva moderada', icon: '🌧️' },
  65: { label: 'Chuva forte', icon: '⛈️' },
  80: { label: 'Pancadas leves', icon: '🌦️' },
  81: { label: 'Pancadas moderadas', icon: '🌧️' },
  82: { label: 'Pancadas fortes', icon: '⛈️' },
  95: { label: 'Trovoadas', icon: '⛈️' },
};

export function getWeatherDescription(code) {
  return WMO_CODES[code] || { label: 'Condição variável', icon: '🌤️' };
}

export function getSeaCondition(waveHeight) {
  if (waveHeight === null || waveHeight === undefined) {
    return { label: 'Sem leitura', className: 'sea-unknown', isCalm: false };
  }
  if (waveHeight < 0.8) {
    return { label: 'Mar calmo', className: 'sea-calm', isCalm: true };
  }
  if (waveHeight <= 1.5) {
    return { label: 'Mar moderado', className: 'sea-moderate', isCalm: false };
  }
  return { label: 'Mar agitado', className: 'sea-rough', isCalm: false };
}

export function formatShortDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}`;
}

