function History({ history, onLoad, onClear }) {
  if (history.length === 0) {
    return (
      <aside className="history-sidebar">
        <h3>History</h3>
        <p className="empty-history">No prompts rewritten yet</p>
      </aside>
    )
  }

  return (
    <aside className="history-sidebar">
      <div className="history-header">
        <h3>History</h3>
        <button onClick={onClear} className="clear-button">
          Clear
        </button>
      </div>
      <div className="history-list">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="history-item"
            onClick={() => onLoad(entry)}
          >
            <div className="history-item-preview">
              {entry.original.substring(0, 80)}
              {entry.original.length > 80 ? '...' : ''}
            </div>
            <div className="history-item-meta">
              <span className="history-item-date">
                {new Date(entry.timestamp).toLocaleDateString()}
              </span>
              <span className="history-item-options">
                {entry.options.modelType} · {entry.options.optimizationGoal}
              </span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}

export default History
