function DocumentSearchPanel({
  filters,
  onFilterChange,
  onSearch,
  onClearFilters,
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200 lg:col-span-2 animate-[slide-up_0.35s_ease-out_both]">
      {/* Panel header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg" style={{ background: 'rgba(107,29,42,0.08)', color: '#6B1D2A' }}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Configuración Búsqueda</h2>
            <p className="text-xs text-slate-400 mt-0.5">Busca por número, expediente o asunto</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            id="btn-buscar"
            type="button"
            onClick={onSearch}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md"
            style={{ background: 'linear-gradient(135deg, #6B1D2A, #4A0E1A)' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Buscar
          </button>
          <button
            id="btn-limpiar"
            type="button"
            onClick={onClearFilters}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Limpiar
          </button>
        </div>
      </div>

      {/* Fields */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { name: 'numero_emision', placeholder: 'Nro. Emisión', icon: '#' },
          { name: 'numero_documento', placeholder: 'Nro. Documento', icon: '№' },
          { name: 'numero_expediente', placeholder: 'Expediente', icon: '📁' },
          { name: 'asunto', placeholder: 'Asunto', icon: '📝' },
          { name: 'referencia_origen', placeholder: 'Referencia origen', icon: '🔗' },
        ].map(({ name, placeholder }) => (
          <input
            key={name}
            name={name}
            value={filters[name] ?? ''}
            onChange={onFilterChange}
            placeholder={placeholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-200 outline-none"
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.boxShadow = '0 0 0 3px rgba(107,29,42,0.08)'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.boxShadow = ''; e.target.style.background = ''; }}
          />
        ))}
      </div>
    </section>
  );
}

export default DocumentSearchPanel;