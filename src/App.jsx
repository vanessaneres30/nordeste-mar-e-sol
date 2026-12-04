import { useEffect, useState } from 'react';
import { NORDESTE_BEACHES } from './data/beaches.js';
import { fetchBeachesConditions } from './services/openMeteo.js';
import { getSeaCondition } from './utils/weatherCodes.js';
import { Header } from './components/Header.jsx';
import { FilterBar } from './components/FilterBar.jsx';
import { BeachCard } from './components/BeachCard.jsx';
import { BeachModal } from './components/BeachModal.jsx';
import './App.css';

const FAVORITES_KEY = 'nordeste_praias_favs_v1';

export default function App() {
  const [beaches, setBeaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [onlyCalmSea, setOnlyCalmSea] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedBeach, setSelectedBeach] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetchBeachesConditions(NORDESTE_BEACHES, controller.signal)
      .then((data) => {
        setBeaches(data);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Erro ao carregar previsões.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [reloadTick]);

  function handleToggleFavorite(beachId) {
    setFavorites((prev) =>
      prev.includes(beachId) ? prev.filter((id) => id !== beachId) : [...prev, beachId]
    );
  }

  function handleClearFilters() {
    setSearch('');
    setSelectedState('');
    setOnlyCalmSea(false);
    setOnlyFavorites(false);
  }

  const filteredBeaches = beaches.filter((beach) => {
    const term = search.trim().toLowerCase();
    const matchesSearch =
      beach.name.toLowerCase().includes(term) || beach.city.toLowerCase().includes(term);

    const matchesState = selectedState === '' || beach.state === selectedState;

    const seaInfo = getSeaCondition(beach.marine?.wave_height);
    const matchesCalmSea = !onlyCalmSea || seaInfo.isCalm;

    const matchesFavorite = !onlyFavorites || favorites.includes(beach.id);

    return matchesSearch && matchesState && matchesCalmSea && matchesFavorite;
  });

  return (
    <div className="app-container">
      <Header
        totalCount={beaches.length}
        favoritesCount={favorites.length}
        onRefresh={() => setReloadTick((t) => t + 1)}
        loading={loading}
      />

      <main className="main-content">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          selectedState={selectedState}
          onStateChange={setSelectedState}
          onlyCalmSea={onlyCalmSea}
          onToggleCalmSea={() => setOnlyCalmSea((prev) => !prev)}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          onClearFilters={handleClearFilters}
        />

        {loading ? (
          <div className="feedback-box">
            <div className="spinner" aria-hidden="true" />
            <p>Consultando clima e ondas nas praias do Nordeste...</p>
          </div>
        ) : error ? (
          <div className="feedback-box error">
            <p>{error}</p>
            <button type="button" onClick={() => setReloadTick((t) => t + 1)}>
              Tentar novamente
            </button>
          </div>
        ) : filteredBeaches.length === 0 ? (
          <div className="feedback-box">
            <p>Nenhuma praia encontrada com os filtros selecionados.</p>
            <button type="button" onClick={handleClearFilters}>
              Limpar filtros
            </button>
          </div>
        ) : (
          <section className="cards-grid" aria-label="Lista de praias do Nordeste">
            {filteredBeaches.map((beach) => (
              <BeachCard
                key={beach.id}
                beach={beach}
                isFavorite={favorites.includes(beach.id)}
                onToggleFavorite={handleToggleFavorite}
                onSelect={setSelectedBeach}
              />
            ))}
          </section>
        )}
      </main>

            <footer className="footer">
        <p>
          © 2026 Vanessa Neres de Souza • Dados meteorológicos e marinhos via{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
            Open-Meteo API
          </a>
        </p>
      </footer>


      <BeachModal beach={selectedBeach} onClose={() => setSelectedBeach(null)} />
    </div>
  );
}

