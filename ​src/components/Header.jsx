export function Header({ totalCount, favoritesCount, onRefresh, loading }) {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>Nordeste Mar &amp; Sol</h1>
          <p>Condições de clima, vento e ondas em tempo real no litoral nordestino</p>
        </div>

        <div className="header-actions">
          <span className="stat-badge">Praias: {totalCount}</span>
          <span className="stat-badge stat-fav">Favoritas: {favoritesCount}</span>
          <button
            type="button"
            className="btn-refresh"
            onClick={onRefresh}
            disabled={loading}
          >
            {loading ? 'Atualizando...' : '↻ Atualizar'}
          </button>
        </div>
      </div>
    </header>
  );
}

