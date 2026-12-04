const STATES = ['AL', 'BA', 'CE', 'MA', 'PB', 'PE', 'PI', 'RN', 'SE'];

export function FilterBar({
  search,
  onSearchChange,
  selectedState,
  onStateChange,
  onlyCalmSea,
  onToggleCalmSea,
  onlyFavorites,
  onToggleFavorites,
  onClearFilters,
}) {
  const hasFilters = search !== '' || selectedState !== '' || onlyCalmSea || onlyFavorites;

  return (
    <section className="filter-bar" aria-label="Filtros das praias">
      <div className="filter-inputs">
        <input
          type="text"
          placeholder="Buscar por praia ou cidade..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
          aria-label="Buscar por praia ou cidade"
        />

        <select
          value={selectedState}
          onChange={(e) => onStateChange(e.target.value)}
          className="state-select"
          aria-label="Filtrar por estado"
        >
          <option value="">Todos os estados (NE)</option>
          {STATES.map((uf) => (
            <option key={uf} value={uf}>
              {uf}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-toggles">
        <button
          type="button"
          onClick={onToggleCalmSea}
          className={`btn-toggle ${onlyCalmSea ? 'active-calm' : ''}`}
        >
          🌊 Só Mar Calmo
        </button>

        <button
          type="button"
          onClick={onToggleFavorites}
          className={`btn-toggle ${onlyFavorites ? 'active-fav' : ''}`}
        >
          {onlyFavorites ? '★ Favoritas' : '☆ Favoritas'}
        </button>

        {hasFilters && (
          <button type="button" onClick={onClearFilters} className="btn-clear">
            Limpar
          </button>
        )}
      </div>
    </section>
  );
}

