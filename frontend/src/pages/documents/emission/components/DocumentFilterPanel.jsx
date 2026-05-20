function DocumentFilterPanel({
  filters,
  statuses,
  priorities,
  documentTypes,
  isLoadingCatalogs,
  onFilterChange,
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold text-slate-900">
        Configuración Filtro
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Filtra documentos usando catálogos del sistema.
      </p>

      <div className="mt-4 space-y-4">
        <select
          name="estado_id"
          value={filters.estado_id}
          onChange={onFilterChange}
          disabled={isLoadingCatalogs}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900 disabled:bg-slate-50 disabled:text-slate-500"
        >
          <option value="">Todos los estados</option>
          {statuses.map((statusItem) => (
            <option key={statusItem.id} value={statusItem.id}>
              {statusItem.name}
            </option>
          ))}
        </select>

        <select
          name="prioridad_id"
          value={filters.prioridad_id}
          onChange={onFilterChange}
          disabled={isLoadingCatalogs}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900 disabled:bg-slate-50 disabled:text-slate-500"
        >
          <option value="">Todas las prioridades</option>
          {priorities.map((priority) => (
            <option key={priority.id} value={priority.id}>
              {priority.name}
            </option>
          ))}
        </select>

        <select
          name="tipo_documento_id"
          value={filters.tipo_documento_id}
          onChange={onFilterChange}
          disabled={isLoadingCatalogs}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900 disabled:bg-slate-50 disabled:text-slate-500"
        >
          <option value="">Todos los tipos de documento</option>
          {documentTypes.map((documentType) => (
            <option key={documentType.id} value={documentType.id}>
              {documentType.name} ({documentType.prefix})
            </option>
          ))}
        </select>
      </div>

      {isLoadingCatalogs && (
        <p className="mt-3 text-xs text-slate-500">
          Cargando catálogos...
        </p>
      )}
    </section>
  );
}

export default DocumentFilterPanel;