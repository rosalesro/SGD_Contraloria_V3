function DocumentSearchPanel({
  filters,
  onFilterChange,
  onSearch,
  onClearFilters,
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200 lg:col-span-2">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Configuración Búsqueda
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Busca documentos por número, expediente o asunto.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onSearch}
            className="rounded-xl bg-red-950 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900"
          >
            Buscar
          </button>

          <button
            type="button"
            onClick={onClearFilters}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Limpiar
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <input
          name="numero_emision"
          value={filters.numero_emision}
          onChange={onFilterChange}
          placeholder="Nro. Emisión"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
        />

        <input
          name="numero_documento"
          value={filters.numero_documento}
          onChange={onFilterChange}
          placeholder="Nro. Documento"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
        />

        <input
          name="numero_expediente"
          value={filters.numero_expediente}
          onChange={onFilterChange}
          placeholder="Expediente"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
        />

        <input
          name="asunto"
          value={filters.asunto}
          onChange={onFilterChange}
          placeholder="Asunto"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
        />
      </div>
    </section>
  );
}

export default DocumentSearchPanel;