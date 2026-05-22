function DocumentFilterPanel({
  filters,
  statuses,
  priorities,
  documentTypes,
  subjectTypes,
  recipients,
  isLoadingCatalogs,
  onFilterChange,
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200 animate-[slide-up_0.4s_ease-out_both]">
      {/* Panel header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-2 rounded-lg" style={{ background: 'rgba(107,29,42,0.08)', color: '#6B1D2A' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-800">Configuración Filtro</h2>
          <p className="text-xs text-slate-400 mt-0.5">Filtra por estado, prioridad y tipo</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-2">
        {/* Fecha Desde */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Fecha Desde</label>
          <input
            type="date"
            name="fecha_desde"
            value={filters.fecha_desde ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          />
        </div>

        {/* Fecha Hasta */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Fecha Hasta</label>
          <input
            type="date"
            name="fecha_hasta"
            value={filters.fecha_hasta ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          />
        </div>

        {/* Estado */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Estado</label>
          <select
            name="estado_id"
            value={filters.estado_id ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px', paddingRight: '28px' }}
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          >
            <option value="">Todos</option>
            {statuses.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Prioridad */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Prioridad</label>
          <select
            name="prioridad_id"
            value={filters.prioridad_id ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px', paddingRight: '28px' }}
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          >
            <option value="">Todas</option>
            {priorities.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* Tipo Doc */}
        <div className="col-span-full xl:col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Tipo Doc.</label>
          <select
            name="tipo_documento_id"
            value={filters.tipo_documento_id ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px', paddingRight: '28px' }}
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          >
            <option value="">Todos</option>
            {documentTypes.map((dt) => (
              <option key={dt.id} value={dt.id}>{dt.name}</option>
            ))}
          </select>
        </div>

        {/* Tipo Asunto */}
        <div className="col-span-full xl:col-span-1">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Tipo Asunto</label>
          <select
            name="tipo_asunto_id"
            value={filters.tipo_asunto_id ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px', paddingRight: '28px' }}
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          >
            <option value="">Todos</option>
            {subjectTypes.map((st) => (
              <option key={st.id} value={st.id}>{st.name}</option>
            ))}
          </select>
        </div>

        {/* Destinatario */}
        <div className="col-span-full">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Destinatario</label>
          <select
            name="destinatario_id"
            value={filters.destinatario_id ?? ''}
            onChange={onFilterChange}
            disabled={isLoadingCatalogs}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px', paddingRight: '28px' }}
            onFocus={e => { e.target.style.borderColor = '#6B1D2A'; e.target.style.background = '#fff'; }}
            onBlur={e => { e.target.style.borderColor = ''; e.target.style.background = ''; }}
          >
            <option value="">Todos</option>
            {recipients.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>
      </div>

      {isLoadingCatalogs && (
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Cargando catálogos...
        </div>
      )}
    </section>
  );
}

export default DocumentFilterPanel;